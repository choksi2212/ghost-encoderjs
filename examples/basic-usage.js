/**
 * GhostEncoder Basic Usage Example
 * Demonstrates keystroke authentication workflow
 */

import GhostEncoder from '../src/ghostencoder.js';

async function basicExample() {
  console.log('🧠 GhostEncoder Basic Usage Example\n');

  // Initialize GhostEncoder
  const encoder = new GhostEncoder({
    inputSize: 50,          // 50 keystroke features
    encodingDim: 16,        // Compress to 16 dimensions
    hiddenLayers: [128, 64], // Hidden layers
    activation: 'selu',     // SELU activation
    dropoutRate: 0.2,       // 20% dropout
    learningRate: 0.001,    // Learning rate
    epochs: 100,            // Training epochs
    anomalyThreshold: 0.15  // Anomaly threshold
  });

  console.log('✅ GhostEncoder initialized\n');

  // Simulate legitimate user's keystroke patterns (20 samples)
  console.log('📊 Generating training data (legitimate user)...');
  const trainingData = [];
  
  for (let i = 0; i < 20; i++) {
    const pattern = [];
    for (let j = 0; j < 50; j++) {
      // Simulate consistent typing pattern with small variations
      pattern.push(0.15 + (Math.random() - 0.5) * 0.05);
    }
    trainingData.push(pattern);
  }

  console.log(`   - Generated ${trainingData.length} training samples\n`);

  // Train the autoencoder
  console.log('🚀 Training autoencoder...');
  const history = await encoder.train(trainingData, {
    epochs: 100,
    batchSize: 4,
    validationSplit: 0.2
  });

  console.log('✅ Training complete!');
  console.log(`   - Final Training Loss: ${history.loss[history.loss.length - 1].toFixed(6)}`);
  console.log(`   - Final Validation Loss: ${history.valLoss[history.valLoss.length - 1].toFixed(6)}\n`);

  // Test 1: Authenticate legitimate user
  console.log('🔍 Test 1: Legitimate User Authentication');
  const legitimatePattern = [];
  for (let j = 0; j < 50; j++) {
    legitimatePattern.push(0.15 + (Math.random() - 0.5) * 0.05);
  }

  const result1 = encoder.authenticate(legitimatePattern);
  console.log('   - Authenticated:', result1.authenticated ? '✅ YES' : '❌ NO');
  console.log('   - Confidence:', (result1.confidence * 100).toFixed(1) + '%');
  console.log('   - Reconstruction Error:', result1.reconstructionError.toFixed(4));
  console.log('   - Threshold:', result1.threshold.toFixed(4));
  console.log();

  // Test 2: Authenticate different user (attacker)
  console.log('🔍 Test 2: Different User (Attacker) Authentication');
  const attackerPattern = [];
  for (let j = 0; j < 50; j++) {
    // Different typing pattern
    attackerPattern.push(0.25 + (Math.random() - 0.5) * 0.10);
  }

  const result2 = encoder.authenticate(attackerPattern);
  console.log('   - Authenticated:', result2.authenticated ? '✅ YES' : '❌ NO');
  console.log('   - Confidence:', (result2.confidence * 100).toFixed(1) + '%');
  console.log('   - Reconstruction Error:', result2.reconstructionError.toFixed(4));
  console.log('   - Threshold:', result2.threshold.toFixed(4));
  console.log();

  // Test 3: Get encoding
  console.log('🔍 Test 3: Get Compressed Encoding');
  const encoding = encoder.getEncoding(legitimatePattern);
  console.log('   - Original Dimension:', legitimatePattern.length);
  console.log('   - Encoded Dimension:', encoding.length);
  console.log('   - Encoding:', encoding.slice(0, 5).map(v => v.toFixed(3)).join(', '), '...');
  console.log();

  // Test 4: Export and import model
  console.log('🔍 Test 4: Export and Import Model');
  const modelData = encoder.exportModel();
  console.log('   - Model exported');
  console.log('   - Model size:', JSON.stringify(modelData).length, 'bytes');

  const newEncoder = new GhostEncoder();
  newEncoder.importModel(modelData);
  console.log('   - Model imported');

  const result3 = newEncoder.authenticate(legitimatePattern);
  console.log('   - Authentication with imported model:', result3.authenticated ? '✅ YES' : '❌ NO');
  console.log();

  console.log('🎉 Example complete!');
}

// Run example
basicExample().catch(console.error);
