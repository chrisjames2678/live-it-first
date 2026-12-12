#!/usr/bin/env node

/**
 * Banned words check script
 * 
 * Checks all copy and content files for banned words that violate
 * the creative brief guidelines and UK ASA advertising rules.
 * 
 * Words used in negation context ("no crystals", "not a guarantee")
 * or in disclaimer contexts ("It isn't", questions about spirituality)
 * are allowed and reported as "likely OK".
 * 
 * Run: npx ts-node --esm scripts/check-banned-words.ts
 * Or:  npm run check:words
 */

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Banned words and phrases from the creative brief
const BANNED_WORDS = [
  'the universe',
  'universe will',
  'energy',
  'vibration',
  'vibrations',
  'attract',
  'attraction',
  'law of attraction',
  'guaranteed',
  'guarantee',
  'secret',
  'lucky girl',
  'abundance',
  'abundance codes',
  'will happen',
  'make it happen',
  'manifest it into reality',
  'results in 30 days',
  'crystals',
  'moon work',
  'ritual',
  'rituals',
  'sacred',
  'goddess',
  'queen',
  'frequency',
];

// Context patterns that make banned words acceptable (negations and disclaimers)
const ACCEPTABLE_CONTEXT_PATTERNS = [
  // Direct negations
  /\bno\s+/i,
  /\bnot\s+/i,
  /\bisn'?t\s+/i,
  /\baren'?t\s+/i,
  /\bwithout\s+/i,
  /\bnever\s+/i,
  /\bdoes\s+not\s+/i,
  /\bdo\s+not\s+/i,
  /\bwill\s+not\s+/i,
  /\bwon'?t\s+/i,
  /\bthere\s+are\s+no\s+/i,
  // Disclaimer sections
  /notFor/i,
  /It\s+isn'?t/i,
  // Questions asking about what it is/isn't
  /Is\s+this\s+a\s+spiritual/i,
  // Explicitly saying what something is NOT
  /a\s+promise\s+that/i,
];

// Files and directories to check
const CONTENT_PATHS = [
  'src/lib/copy.ts',
  'src/lib/config.ts',
  'src/lib/journal.ts',
  'src/components',
  'src/app',
];

// File extensions to check
const CHECK_EXTENSIONS = ['.ts', '.tsx', '.md', '.json'];

interface Violation {
  file: string;
  line: number;
  word: string;
  context: string;
  isAcceptable: boolean;
}

function isAcceptableContext(line: string, word: string, surroundingLines: string[]): boolean {
  const lowerLine = line.toLowerCase();
  const wordIndex = lowerLine.indexOf(word.toLowerCase());
  
  if (wordIndex === -1) return false;
  
  // Check if any acceptable pattern appears in the line
  for (const pattern of ACCEPTABLE_CONTEXT_PATTERNS) {
    if (pattern.test(line)) {
      return true;
    }
  }
  
  // Check the surrounding context (previous lines)
  const contextText = surroundingLines.join(' ');
  for (const pattern of ACCEPTABLE_CONTEXT_PATTERNS) {
    if (pattern.test(contextText)) {
      return true;
    }
  }
  
  // Check if word is preceded by negation
  const beforeWord = lowerLine.slice(Math.max(0, wordIndex - 30), wordIndex);
  if (/\b(no|not|isn'?t|aren'?t|never|without)\b/i.test(beforeWord)) {
    return true;
  }
  
  // Check for patterns like "not a guarantee"
  if (lowerLine.includes(`not a ${word.toLowerCase()}`)) {
    return true;
  }
  
  return false;
}

function checkFile(filePath: string): Violation[] {
  const violations: Violation[] = [];
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');

  lines.forEach((line, index) => {
    const lowerLine = line.toLowerCase();
    
    for (const bannedWord of BANNED_WORDS) {
      if (lowerLine.includes(bannedWord.toLowerCase())) {
        // Get surrounding lines for context
        const surroundingLines = lines.slice(Math.max(0, index - 5), index + 1);
        const isAcceptable = isAcceptableContext(line, bannedWord, surroundingLines);
        
        violations.push({
          file: filePath,
          line: index + 1,
          word: bannedWord,
          context: line.trim().slice(0, 100),
          isAcceptable,
        });
      }
    }
  });

  return violations;
}

function walkDirectory(dir: string): string[] {
  const files: string[] = [];
  
  if (!fs.existsSync(dir)) {
    return files;
  }

  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      files.push(...walkDirectory(fullPath));
    } else if (CHECK_EXTENSIONS.some(ext => item.endsWith(ext))) {
      files.push(fullPath);
    }
  }
  
  return files;
}

function main() {
  console.log('🔍 Checking for banned words...\n');
  console.log('Banned words:', BANNED_WORDS.join(', '));
  console.log('\n---\n');

  const projectRoot = path.resolve(__dirname, '..');
  const allViolations: Violation[] = [];

  for (const contentPath of CONTENT_PATHS) {
    const fullPath = path.join(projectRoot, contentPath);
    
    if (!fs.existsSync(fullPath)) {
      continue;
    }

    const stat = fs.statSync(fullPath);
    const files = stat.isDirectory() 
      ? walkDirectory(fullPath) 
      : [fullPath];

    for (const file of files) {
      const violations = checkFile(file);
      allViolations.push(...violations);
    }
  }

  const realViolations = allViolations.filter(v => !v.isAcceptable);
  const acceptableUses = allViolations.filter(v => v.isAcceptable);

  if (realViolations.length === 0) {
    console.log('✅ No banned words found!\n');
    
    if (acceptableUses.length > 0) {
      console.log(`ℹ️  Found ${acceptableUses.length} acceptable use(s) (negations/disclaimers):\n`);
      for (const v of acceptableUses) {
        const relativePath = path.relative(projectRoot, v.file);
        console.log(`   ${relativePath}:${v.line} - "${v.word}" (acceptable context)`);
      }
      console.log('');
    }
    
    console.log('All content complies with the creative brief guidelines.');
    process.exit(0);
  }

  console.log(`❌ Found ${realViolations.length} violation(s):\n`);

  for (const violation of realViolations) {
    const relativePath = path.relative(projectRoot, violation.file);
    console.log(`📄 ${relativePath}:${violation.line}`);
    console.log(`   Word: "${violation.word}"`);
    console.log(`   Context: ${violation.context}`);
    console.log('');
  }

  if (acceptableUses.length > 0) {
    console.log(`\nℹ️  Also found ${acceptableUses.length} acceptable use(s) (negations/disclaimers):`);
    for (const v of acceptableUses) {
      const relativePath = path.relative(projectRoot, v.file);
      console.log(`   ${relativePath}:${v.line} - "${v.word}"`);
    }
  }

  console.log('\n---');
  console.log('Please review and update the content to remove banned words.');
  console.log('See the creative brief for approved alternatives.');
  
  process.exit(1);
}

main();
