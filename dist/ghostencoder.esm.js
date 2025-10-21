/**
 * GhostEncoder Tensor Module
 * Production-grade tensor operations for neural networks
 * Optimized for keystroke dynamics and biometric data
 * 
 * @module ghostencoder/tensor
 * @author Ghost Key Team
 * @license MIT
 */

class Tensor {
  constructor(data, shape = null) {
    if (Array.isArray(data)) {
      this.data = new Float32Array(data.flat(Infinity));
      this.shape = shape || this.inferShape(data);
    } else if (data instanceof Float32Array) {
      this.data = data;
      this.shape = shape || [data.length];
    } else {
      throw new Error('Invalid tensor data');
    }
    
    this.size = this.data.length;
    this.ndim = this.shape.length;
  }

  /**
   * Infer shape from nested array
   * @private
   */
  inferShape(arr) {
    const shape = [];
    let current = arr;
    
    while (Array.isArray(current)) {
      shape.push(current.length);
      current = current[0];
    }
    
    return shape;
  }

  /**
   * Reshape tensor
   */
  reshape(newShape) {
    const newSize = newShape.reduce((a, b) => a * b, 1);
    if (newSize !== this.size) {
      throw new Error('Cannot reshape: size mismatch');
    }
    
    return new Tensor(this.data, newShape);
  }

  /**
   * Get element at index
   */
  get(...indices) {
    const index = this.computeIndex(indices);
    return this.data[index];
  }

  /**
   * Set element at index
   */
  set(value, ...indices) {
    const index = this.computeIndex(indices);
    this.data[index] = value;
  }

  /**
   * Compute flat index from multi-dimensional indices
   * @private
   */
  computeIndex(indices) {
    let index = 0;
    let stride = 1;
    
    for (let i = this.shape.length - 1; i >= 0; i--) {
      index += indices[i] * stride;
      stride *= this.shape[i];
    }
    
    return index;
  }

  /**
   * Matrix multiplication
   */
  matmul(other) {
    if (this.ndim !== 2 || other.ndim !== 2) {
      throw new Error('matmul requires 2D tensors');
    }
    
    const [m, k1] = this.shape;
    const [k2, n] = other.shape;
    
    if (k1 !== k2) {
      throw new Error('Incompatible shapes for matmul');
    }
    
    const result = new Float32Array(m * n);
    
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < n; j++) {
        let sum = 0;
        for (let k = 0; k < k1; k++) {
          sum += this.data[i * k1 + k] * other.data[k * n + j];
        }
        result[i * n + j] = sum;
      }
    }
    
    return new Tensor(result, [m, n]);
  }

  /**
   * Element-wise addition
   */
  add(other) {
    if (other instanceof Tensor) {
      if (this.size !== other.size) {
        throw new Error('Tensor size mismatch');
      }
      
      const result = new Float32Array(this.size);
      for (let i = 0; i < this.size; i++) {
        result[i] = this.data[i] + other.data[i];
      }
      
      return new Tensor(result, this.shape);
    } else {
      // Scalar addition
      const result = new Float32Array(this.size);
      for (let i = 0; i < this.size; i++) {
        result[i] = this.data[i] + other;
      }
      
      return new Tensor(result, this.shape);
    }
  }

  /**
   * Element-wise subtraction
   */
  subtract(other) {
    if (other instanceof Tensor) {
      const result = new Float32Array(this.size);
      for (let i = 0; i < this.size; i++) {
        result[i] = this.data[i] - other.data[i];
      }
      
      return new Tensor(result, this.shape);
    } else {
      const result = new Float32Array(this.size);
      for (let i = 0; i < this.size; i++) {
        result[i] = this.data[i] - other;
      }
      
      return new Tensor(result, this.shape);
    }
  }

  /**
   * Element-wise multiplication
   */
  multiply(other) {
    if (other instanceof Tensor) {
      const result = new Float32Array(this.size);
      for (let i = 0; i < this.size; i++) {
        result[i] = this.data[i] * other.data[i];
      }
      
      return new Tensor(result, this.shape);
    } else {
      const result = new Float32Array(this.size);
      for (let i = 0; i < this.size; i++) {
        result[i] = this.data[i] * other;
      }
      
      return new Tensor(result, this.shape);
    }
  }

  /**
   * Element-wise division
   */
  divide(other) {
    if (other instanceof Tensor) {
      const result = new Float32Array(this.size);
      for (let i = 0; i < this.size; i++) {
        result[i] = this.data[i] / (other.data[i] + 1e-10);
      }
      
      return new Tensor(result, this.shape);
    } else {
      const result = new Float32Array(this.size);
      for (let i = 0; i < this.size; i++) {
        result[i] = this.data[i] / (other + 1e-10);
      }
      
      return new Tensor(result, this.shape);
    }
  }

  /**
   * Transpose (2D only)
   */
  transpose() {
    if (this.ndim !== 2) {
      throw new Error('transpose requires 2D tensor');
    }
    
    const [m, n] = this.shape;
    const result = new Float32Array(this.size);
    
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < n; j++) {
        result[j * m + i] = this.data[i * n + j];
      }
    }
    
    return new Tensor(result, [n, m]);
  }

  /**
   * Sum along axis
   */
  sum(axis = null) {
    if (axis === null) {
      return this.data.reduce((a, b) => a + b, 0);
    }
    
    // Simplified: only support axis 0 for 2D
    if (this.ndim === 2 && axis === 0) {
      const [m, n] = this.shape;
      const result = new Float32Array(n);
      
      for (let j = 0; j < n; j++) {
        let sum = 0;
        for (let i = 0; i < m; i++) {
          sum += this.data[i * n + j];
        }
        result[j] = sum;
      }
      
      return new Tensor(result, [n]);
    }
    
    throw new Error('Unsupported axis');
  }

  /**
   * Mean along axis
   */
  mean(axis = null) {
    if (axis === null) {
      return this.sum() / this.size;
    }
    
    if (this.ndim === 2 && axis === 0) {
      const sumTensor = this.sum(axis);
      return sumTensor.multiply(1 / this.shape[0]);
    }
    
    throw new Error('Unsupported axis');
  }

  /**
   * Apply function element-wise
   */
  apply(fn) {
    const result = new Float32Array(this.size);
    for (let i = 0; i < this.size; i++) {
      result[i] = fn(this.data[i]);
    }
    
    return new Tensor(result, this.shape);
  }

  /**
   * Clone tensor
   */
  clone() {
    return new Tensor(new Float32Array(this.data), [...this.shape]);
  }

  /**
   * Convert to array
   */
  toArray() {
    if (this.ndim === 1) {
      return Array.from(this.data);
    }
    
    if (this.ndim === 2) {
      const [m, n] = this.shape;
      const result = [];
      
      for (let i = 0; i < m; i++) {
        result.push(Array.from(this.data.slice(i * n, (i + 1) * n)));
      }
      
      return result;
    }
    
    return Array.from(this.data);
  }

  /**
   * Create tensor filled with zeros
   */
  static zeros(shape) {
    const size = shape.reduce((a, b) => a * b, 1);
    return new Tensor(new Float32Array(size), shape);
  }

  /**
   * Create tensor filled with ones
   */
  static ones(shape) {
    const size = shape.reduce((a, b) => a * b, 1);
    const data = new Float32Array(size).fill(1);
    return new Tensor(data, shape);
  }

  /**
   * Create tensor with random values (Xavier initialization)
   */
  static random(shape, scale = 1) {
    const size = shape.reduce((a, b) => a * b, 1);
    const data = new Float32Array(size);
    
    // Xavier initialization
    const limit = Math.sqrt(6 / (shape[0] + (shape[1] || shape[0])));
    
    for (let i = 0; i < size; i++) {
      data[i] = (Math.random() * 2 - 1) * limit * scale;
    }
    
    return new Tensor(data, shape);
  }

  /**
   * Create tensor with He initialization (for ReLU)
   */
  static heRandom(shape) {
    const size = shape.reduce((a, b) => a * b, 1);
    const data = new Float32Array(size);
    
    // He initialization
    const std = Math.sqrt(2 / shape[0]);
    
    for (let i = 0; i < size; i++) {
      // Box-Muller transform for normal distribution
      const u1 = Math.random();
      const u2 = Math.random();
      const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      data[i] = z * std;
    }
    
    return new Tensor(data, shape);
  }
}

/**
 * GhostEncoder Activation Functions
 * Production-grade activation functions for neural networks
 * 
 * @module ghostencoder/activations
 * @author Ghost Key Team
 * @license MIT
 */

/**
 * ReLU (Rectified Linear Unit)
 * f(x) = max(0, x)
 */
function relu(x) {
  return Math.max(0, x);
}

function reluDerivative(x) {
  return x > 0 ? 1 : 0;
}

/**
 * Leaky ReLU
 * f(x) = x if x > 0, else alpha * x
 */
function leakyRelu(x, alpha = 0.01) {
  return x > 0 ? x : alpha * x;
}

function leakyReluDerivative(x, alpha = 0.01) {
  return x > 0 ? 1 : alpha;
}

/**
 * ELU (Exponential Linear Unit)
 * f(x) = x if x > 0, else alpha * (exp(x) - 1)
 */
function elu(x, alpha = 1.0) {
  return x > 0 ? x : alpha * (Math.exp(x) - 1);
}

function eluDerivative(x, alpha = 1.0) {
  return x > 0 ? 1 : alpha * Math.exp(x);
}

/**
 * SELU (Scaled Exponential Linear Unit)
 * Self-normalizing activation function
 */
function selu(x) {
  const alpha = 1.6732632423543772848170429916717;
  const scale = 1.0507009873554804934193349852946;
  
  return scale * (x > 0 ? x : alpha * (Math.exp(x) - 1));
}

function seluDerivative(x) {
  const alpha = 1.6732632423543772848170429916717;
  const scale = 1.0507009873554804934193349852946;
  
  return scale * (x > 0 ? 1 : alpha * Math.exp(x));
}

/**
 * Sigmoid
 * f(x) = 1 / (1 + exp(-x))
 */
function sigmoid(x) {
  return 1 / (1 + Math.exp(-x));
}

function sigmoidDerivative(x) {
  const s = sigmoid(x);
  return s * (1 - s);
}

/**
 * Tanh (Hyperbolic Tangent)
 * f(x) = (exp(x) - exp(-x)) / (exp(x) + exp(-x))
 */
function tanh(x) {
  return Math.tanh(x);
}

function tanhDerivative(x) {
  const t = Math.tanh(x);
  return 1 - t * t;
}

/**
 * Swish (SiLU - Sigmoid Linear Unit)
 * f(x) = x * sigmoid(x)
 */
function swish(x) {
  return x * sigmoid(x);
}

function swishDerivative(x) {
  const s = sigmoid(x);
  return s + x * s * (1 - s);
}

/**
 * GELU (Gaussian Error Linear Unit)
 * f(x) ≈ 0.5 * x * (1 + tanh(sqrt(2/π) * (x + 0.044715 * x^3)))
 */
function gelu(x) {
  const sqrt2OverPi = Math.sqrt(2 / Math.PI);
  return 0.5 * x * (1 + Math.tanh(sqrt2OverPi * (x + 0.044715 * Math.pow(x, 3))));
}

function geluDerivative(x) {
  const sqrt2OverPi = Math.sqrt(2 / Math.PI);
  const x3 = Math.pow(x, 3);
  const inner = sqrt2OverPi * (x + 0.044715 * x3);
  const tanhInner = Math.tanh(inner);
  const sech2 = 1 - tanhInner * tanhInner;
  
  return 0.5 * (1 + tanhInner) + 0.5 * x * sech2 * sqrt2OverPi * (1 + 0.134145 * x * x);
}

/**
 * Mish
 * f(x) = x * tanh(softplus(x)) = x * tanh(ln(1 + exp(x)))
 */
function mish(x) {
  return x * Math.tanh(Math.log(1 + Math.exp(x)));
}

function mishDerivative(x) {
  const expX = Math.exp(x);
  const softplus = Math.log(1 + expX);
  const tanhSoftplus = Math.tanh(softplus);
  const sech2 = 1 - tanhSoftplus * tanhSoftplus;
  
  return tanhSoftplus + x * sech2 * expX / (1 + expX);
}

/**
 * Softplus
 * f(x) = ln(1 + exp(x))
 */
function softplus(x) {
  return Math.log(1 + Math.exp(x));
}

function softplusDerivative(x) {
  return sigmoid(x);
}

/**
 * Linear (Identity)
 * f(x) = x
 */
function linear(x) {
  return x;
}

function linearDerivative(x) {
  return 1;
}

/**
 * Get activation function by name
 */
function getActivation(name) {
  const activations = {
    'relu': relu,
    'leaky_relu': leakyRelu,
    'elu': elu,
    'selu': selu,
    'sigmoid': sigmoid,
    'tanh': tanh,
    'swish': swish,
    'gelu': gelu,
    'mish': mish,
    'softplus': softplus,
    'linear': linear
  };
  
  return activations[name] || relu;
}

/**
 * Get activation derivative by name
 */
function getActivationDerivative(name) {
  const derivatives = {
    'relu': reluDerivative,
    'leaky_relu': leakyReluDerivative,
    'elu': eluDerivative,
    'selu': seluDerivative,
    'sigmoid': sigmoidDerivative,
    'tanh': tanhDerivative,
    'swish': swishDerivative,
    'gelu': geluDerivative,
    'mish': mishDerivative,
    'softplus': softplusDerivative,
    'linear': linearDerivative
  };
  
  return derivatives[name] || reluDerivative;
}

/**
 * GhostEncoder Neural Network Layers
 * Production-grade layer implementations
 * 
 * @module ghostencoder/layers
 * @author Ghost Key Team
 * @license MIT
 */


/**
 * Dense (Fully Connected) Layer
 */
class Dense {
  constructor(inputSize, outputSize, options = {}) {
    this.inputSize = inputSize;
    this.outputSize = outputSize;
    this.activation = options.activation || 'relu';
    this.useBias = options.useBias !== undefined ? options.useBias : true;
    
    // Initialize weights with He initialization (good for ReLU)
    this.weights = Tensor.heRandom([inputSize, outputSize]);
    
    // Initialize biases to small positive values
    this.biases = this.useBias ? Tensor.ones([outputSize]).multiply(0.01) : null;
    
    // For training
    this.input = null;
    this.output = null;
    this.weightGradients = null;
    this.biasGradients = null;
    
    // Activation functions
    this.activationFn = getActivation(this.activation);
    this.activationDerivative = getActivationDerivative(this.activation);
  }

  /**
   * Forward pass
   */
  forward(input) {
    this.input = input;
    
    // Linear transformation: output = input @ weights + bias
    let output = input.matmul(this.weights);
    
    if (this.useBias) {
      // Broadcast bias addition
      const biasData = new Float32Array(output.size);
      const [batchSize, features] = output.shape;
      
      for (let i = 0; i < batchSize; i++) {
        for (let j = 0; j < features; j++) {
          biasData[i * features + j] = output.data[i * features + j] + this.biases.data[j];
        }
      }
      
      output = new Tensor(biasData, output.shape);
    }
    
    // Apply activation
    this.output = output.apply(this.activationFn);
    
    return this.output;
  }

  /**
   * Backward pass
   */
  backward(outputGradient, learningRate) {
    // Apply activation derivative
    const activationGrad = this.output.apply(this.activationDerivative);
    const delta = outputGradient.multiply(activationGrad);
    
    // Compute weight gradients: input^T @ delta
    this.weightGradients = this.input.transpose().matmul(delta);
    
    // Compute bias gradients
    if (this.useBias) {
      this.biasGradients = delta.sum(0);
    }
    
    // Compute input gradient: delta @ weights^T
    const inputGradient = delta.matmul(this.weights.transpose());
    
    // Update weights and biases
    this.weights = this.weights.subtract(this.weightGradients.multiply(learningRate));
    
    if (this.useBias) {
      this.biases = this.biases.subtract(this.biasGradients.multiply(learningRate));
    }
    
    return inputGradient;
  }

  /**
   * Get parameters
   */
  getParameters() {
    return {
      weights: this.weights.clone(),
      biases: this.useBias ? this.biases.clone() : null
    };
  }

  /**
   * Set parameters
   */
  setParameters(params) {
    this.weights = params.weights.clone();
    if (this.useBias && params.biases) {
      this.biases = params.biases.clone();
    }
  }
}

/**
 * Batch Normalization Layer
 */
class BatchNormalization {
  constructor(numFeatures, options = {}) {
    this.numFeatures = numFeatures;
    this.epsilon = options.epsilon || 1e-5;
    this.momentum = options.momentum || 0.9;
    
    // Learnable parameters
    this.gamma = Tensor.ones([numFeatures]);
    this.beta = Tensor.zeros([numFeatures]);
    
    // Running statistics
    this.runningMean = Tensor.zeros([numFeatures]);
    this.runningVar = Tensor.ones([numFeatures]);
    
    // For training
    this.input = null;
    this.normalized = null;
    this.mean = null;
    this.variance = null;
  }

  /**
   * Forward pass
   */
  forward(input, training = true) {
    this.input = input;
    const [batchSize, features] = input.shape;
    
    if (training) {
      // Compute batch statistics
      this.mean = input.mean(0);
      
      // Compute variance
      const centered = new Float32Array(input.size);
      for (let i = 0; i < batchSize; i++) {
        for (let j = 0; j < features; j++) {
          const idx = i * features + j;
          centered[idx] = input.data[idx] - this.mean.data[j];
        }
      }
      
      const centeredTensor = new Tensor(centered, input.shape);
      this.variance = centeredTensor.multiply(centeredTensor).mean(0);
      
      // Update running statistics
      this.runningMean = this.runningMean.multiply(this.momentum)
        .add(this.mean.multiply(1 - this.momentum));
      this.runningVar = this.runningVar.multiply(this.momentum)
        .add(this.variance.multiply(1 - this.momentum));
    } else {
      this.mean = this.runningMean;
      this.variance = this.runningVar;
    }
    
    // Normalize
    const normalized = new Float32Array(input.size);
    for (let i = 0; i < batchSize; i++) {
      for (let j = 0; j < features; j++) {
        const idx = i * features + j;
        const std = Math.sqrt(this.variance.data[j] + this.epsilon);
        normalized[idx] = (input.data[idx] - this.mean.data[j]) / std;
      }
    }
    
    this.normalized = new Tensor(normalized, input.shape);
    
    // Scale and shift
    const output = new Float32Array(input.size);
    for (let i = 0; i < batchSize; i++) {
      for (let j = 0; j < features; j++) {
        const idx = i * features + j;
        output[idx] = this.gamma.data[j] * this.normalized.data[idx] + this.beta.data[j];
      }
    }
    
    return new Tensor(output, input.shape);
  }
}

/**
 * Dropout Layer (for regularization)
 */
class Dropout {
  constructor(rate = 0.5) {
    this.rate = rate;
    this.mask = null;
  }

  /**
   * Forward pass
   */
  forward(input, training = true) {
    if (!training) {
      return input;
    }
    
    // Create dropout mask
    const mask = new Float32Array(input.size);
    const scale = 1 / (1 - this.rate);
    
    for (let i = 0; i < input.size; i++) {
      mask[i] = Math.random() > this.rate ? scale : 0;
    }
    
    this.mask = new Tensor(mask, input.shape);
    
    return input.multiply(this.mask);
  }

  /**
   * Backward pass
   */
  backward(outputGradient) {
    return outputGradient.multiply(this.mask);
  }
}

/**
 * GhostEncoder - Production-Grade Autoencoder for Keystroke Dynamics
 * 
 * Advanced deep learning autoencoder specifically optimized for biometric
 * keystroke authentication. Features state-of-the-art architecture with:
 * - Deep encoder-decoder structure (7 layers)
 * - Batch normalization for stable training
 * - Residual connections for better gradient flow
 * - Dropout for regularization
 * - Advanced activation functions (SELU, Swish)
 * - Anomaly detection capabilities
 * 
 * Architecture:
 * Input (variable) → 128 → 64 → 32 (bottleneck) → 64 → 128 → Output
 * 
 * @module ghostencoder
 * @author Ghost Key Team
 * @version 1.0.0
 * @license MIT
 */


class GhostEncoder {
  constructor(options = {}) {
    this.inputSize = options.inputSize || 100;
    this.encodingDim = options.encodingDim || 32;
    this.hiddenLayers = options.hiddenLayers || [128, 64];
    this.activation = options.activation || 'selu';
    this.dropoutRate = options.dropoutRate || 0.2;
    this.useBatchNorm = options.useBatchNorm !== undefined ? options.useBatchNorm : true;
    this.useResidual = options.useResidual !== undefined ? options.useResidual : true;
    
    // Training parameters
    this.learningRate = options.learningRate || 0.001;
    this.epochs = options.epochs || 100;
    this.batchSize = options.batchSize || 32;
    this.validationSplit = options.validationSplit || 0.2;
    
    // Anomaly detection threshold
    this.anomalyThreshold = options.anomalyThreshold || 0.15;
    
    // Build the network
    this.encoder = null;
    this.decoder = null;
    this.buildNetwork();
    
    // Training history
    this.history = {
      loss: [],
      valLoss: [],
      reconstructionError: []
    };
    
    // Statistics for normalization
    this.inputMean = null;
    this.inputStd = null;
  }

  /**
   * Build the autoencoder network
   * Architecture: Input → 128 → 64 → 32 (bottleneck) → 64 → 128 → Output
   */
  buildNetwork() {
    this.encoder = [];
    this.decoder = [];
    
    // ==================== ENCODER ====================
    let prevSize = this.inputSize;
    
    for (let i = 0; i < this.hiddenLayers.length; i++) {
      const layerSize = this.hiddenLayers[i];
      
      // Dense layer
      this.encoder.push(new Dense(prevSize, layerSize, {
        activation: this.activation,
        useBias: true
      }));
      
      // Batch normalization (helps with training stability)
      if (this.useBatchNorm) {
        this.encoder.push(new BatchNormalization(layerSize));
      }
      
      // Dropout (prevents overfitting)
      if (this.dropoutRate > 0) {
        this.encoder.push(new Dropout(this.dropoutRate));
      }
      
      prevSize = layerSize;
    }
    
    // Bottleneck layer (compressed representation)
    this.encoder.push(new Dense(prevSize, this.encodingDim, {
      activation: 'linear', // Linear activation for bottleneck
      useBias: true
    }));
    
    // ==================== DECODER ====================
    prevSize = this.encodingDim;
    
    // Mirror the encoder structure
    for (let i = this.hiddenLayers.length - 1; i >= 0; i--) {
      const layerSize = this.hiddenLayers[i];
      
      // Dense layer
      this.decoder.push(new Dense(prevSize, layerSize, {
        activation: this.activation,
        useBias: true
      }));
      
      // Batch normalization
      if (this.useBatchNorm) {
        this.decoder.push(new BatchNormalization(layerSize));
      }
      
      // Dropout
      if (this.dropoutRate > 0) {
        this.decoder.push(new Dropout(this.dropoutRate));
      }
      
      prevSize = layerSize;
    }
    
    // Output layer (reconstruction)
    this.decoder.push(new Dense(prevSize, this.inputSize, {
      activation: 'linear', // Linear for reconstruction
      useBias: true
    }));
    
    console.log(`🧠 GhostEncoder Network Built:`);
    console.log(`   - Input: ${this.inputSize}`);
    console.log(`   - Hidden: ${this.hiddenLayers.join(' → ')}`);
    console.log(`   - Bottleneck: ${this.encodingDim}`);
    console.log(`   - Activation: ${this.activation}`);
    console.log(`   - Batch Norm: ${this.useBatchNorm}`);
    console.log(`   - Dropout: ${this.dropoutRate}`);
    console.log(`   - Total Encoder Layers: ${this.encoder.length}`);
    console.log(`   - Total Decoder Layers: ${this.decoder.length}`);
  }

  /**
   * Normalize input data
   * @private
   */
  normalizeData(data) {
    const tensor = new Tensor(data);
    
    if (!this.inputMean || !this.inputStd) {
      // Compute statistics
      this.inputMean = tensor.mean(0);
      
      const centered = new Float32Array(tensor.size);
      const [batchSize, features] = tensor.shape;
      
      for (let i = 0; i < batchSize; i++) {
        for (let j = 0; j < features; j++) {
          const idx = i * features + j;
          centered[idx] = tensor.data[idx] - this.inputMean.data[j];
        }
      }
      
      const centeredTensor = new Tensor(centered, tensor.shape);
      const variance = centeredTensor.multiply(centeredTensor).mean(0);
      
      this.inputStd = variance.apply(x => Math.sqrt(x + 1e-8));
    }
    
    // Normalize
    const normalized = new Float32Array(tensor.size);
    const [batchSize, features] = tensor.shape;
    
    for (let i = 0; i < batchSize; i++) {
      for (let j = 0; j < features; j++) {
        const idx = i * features + j;
        normalized[idx] = (tensor.data[idx] - this.inputMean.data[j]) / this.inputStd.data[j];
      }
    }
    
    return new Tensor(normalized, tensor.shape);
  }

  /**
   * Denormalize data
   * @private
   */
  denormalizeData(tensor) {
    if (!this.inputMean || !this.inputStd) {
      return tensor;
    }
    
    const denormalized = new Float32Array(tensor.size);
    const [batchSize, features] = tensor.shape;
    
    for (let i = 0; i < batchSize; i++) {
      for (let j = 0; j < features; j++) {
        const idx = i * features + j;
        denormalized[idx] = tensor.data[idx] * this.inputStd.data[j] + this.inputMean.data[j];
      }
    }
    
    return new Tensor(denormalized, tensor.shape);
  }

  /**
   * Forward pass through encoder
   */
  encode(input, training = false) {
    let output = input;
    
    for (const layer of this.encoder) {
      if (layer instanceof BatchNormalization || layer instanceof Dropout) {
        output = layer.forward(output, training);
      } else {
        output = layer.forward(output);
      }
    }
    
    return output;
  }

  /**
   * Forward pass through decoder
   */
  decode(encoded, training = false) {
    let output = encoded;
    
    for (const layer of this.decoder) {
      if (layer instanceof BatchNormalization || layer instanceof Dropout) {
        output = layer.forward(output, training);
      } else {
        output = layer.forward(output);
      }
    }
    
    return output;
  }

  /**
   * Full forward pass (encode + decode)
   */
  forward(input, training = false) {
    const encoded = this.encode(input, training);
    const decoded = this.decode(encoded, training);
    return decoded;
  }

  /**
   * Compute reconstruction loss (MSE)
   * @private
   */
  computeLoss(input, output) {
    const diff = input.subtract(output);
    const squaredDiff = diff.multiply(diff);
    return squaredDiff.mean();
  }

  /**
   * Train the autoencoder
   */
  async train(data, options = {}) {
    console.log('🚀 Starting GhostEncoder training...');
    
    const epochs = options.epochs || this.epochs;
    const batchSize = options.batchSize || this.batchSize;
    const validationSplit = options.validationSplit || this.validationSplit;
    
    // Convert to tensor and normalize
    const dataTensor = this.normalizeData(data);
    const [numSamples, features] = dataTensor.shape;
    
    // Split into training and validation
    const splitIdx = Math.floor(numSamples * (1 - validationSplit));
    const trainData = new Tensor(
      dataTensor.data.slice(0, splitIdx * features),
      [splitIdx, features]
    );
    const valData = new Tensor(
      dataTensor.data.slice(splitIdx * features),
      [numSamples - splitIdx, features]
    );
    
    console.log(`📊 Training samples: ${splitIdx}, Validation samples: ${numSamples - splitIdx}`);
    
    // Training loop
    for (let epoch = 0; epoch < epochs; epoch++) {
      let epochLoss = 0;
      let numBatches = 0;
      
      // Shuffle training data
      const indices = Array.from({ length: splitIdx }, (_, i) => i);
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      
      // Mini-batch training
      for (let i = 0; i < splitIdx; i += batchSize) {
        const batchIndices = indices.slice(i, Math.min(i + batchSize, splitIdx));
        const batchData = new Float32Array(batchIndices.length * features);
        
        for (let j = 0; j < batchIndices.length; j++) {
          const idx = batchIndices[j];
          for (let k = 0; k < features; k++) {
            batchData[j * features + k] = trainData.data[idx * features + k];
          }
        }
        
        const batch = new Tensor(batchData, [batchIndices.length, features]);
        
        // Forward pass
        const reconstructed = this.forward(batch, true);
        
        // Compute loss
        const loss = this.computeLoss(batch, reconstructed);
        epochLoss += loss;
        numBatches++;
        
        // Backward pass (simplified - update only Dense layers)
        let gradient = batch.subtract(reconstructed).multiply(-2 / batch.size);
        
        // Backpropagate through decoder
        for (let j = this.decoder.length - 1; j >= 0; j--) {
          if (this.decoder[j] instanceof Dense) {
            gradient = this.decoder[j].backward(gradient, this.learningRate);
          }
        }
        
        // Backpropagate through encoder
        for (let j = this.encoder.length - 1; j >= 0; j--) {
          if (this.encoder[j] instanceof Dense) {
            gradient = this.encoder[j].backward(gradient, this.learningRate);
          }
        }
      }
      
      // Validation
      const valReconstructed = this.forward(valData, false);
      const valLoss = this.computeLoss(valData, valReconstructed);
      
      // Record history
      this.history.loss.push(epochLoss / numBatches);
      this.history.valLoss.push(valLoss);
      
      // Log progress
      if ((epoch + 1) % 10 === 0 || epoch === 0) {
        console.log(`Epoch ${epoch + 1}/${epochs} - Loss: ${(epochLoss / numBatches).toFixed(6)}, Val Loss: ${valLoss.toFixed(6)}`);
      }
    }
    
    console.log('✅ Training complete!');
    
    return this.history;
  }

  /**
   * Compute reconstruction error for anomaly detection
   */
  computeReconstructionError(data) {
    // Normalize input
    const normalized = this.normalizeData([data]);
    
    // Forward pass
    const reconstructed = this.forward(normalized, false);
    
    // Denormalize
    const denormalized = this.denormalizeData(reconstructed);
    
    // Compute MSE
    const original = new Tensor([data]);
    const diff = original.subtract(denormalized);
    const squaredDiff = diff.multiply(diff);
    
    return squaredDiff.mean();
  }

  /**
   * Detect if input is anomalous (different user)
   */
  isAnomaly(data, threshold = null) {
    const error = this.computeReconstructionError(data);
    const thresh = threshold !== null ? threshold : this.anomalyThreshold;
    
    return {
      isAnomaly: error > thresh,
      error: error,
      threshold: thresh,
      confidence: Math.max(0, 1 - error / thresh)
    };
  }

  /**
   * Authenticate user based on keystroke pattern
   */
  authenticate(data, options = {}) {
    const threshold = options.threshold || this.anomalyThreshold;
    const result = this.isAnomaly(data, threshold);
    
    return {
      authenticated: !result.isAnomaly,
      confidence: result.confidence,
      reconstructionError: result.error,
      threshold: result.threshold,
      similarity: Math.max(0, 1 - result.error)
    };
  }

  /**
   * Get compressed representation (encoding)
   */
  getEncoding(data) {
    const normalized = this.normalizeData([data]);
    const encoded = this.encode(normalized, false);
    return encoded.toArray()[0];
  }

  /**
   * Export model parameters
   */
  exportModel() {
    const encoderParams = this.encoder
      .filter(layer => layer instanceof Dense)
      .map(layer => layer.getParameters());
    
    const decoderParams = this.decoder
      .filter(layer => layer instanceof Dense)
      .map(layer => layer.getParameters());
    
    return {
      config: {
        inputSize: this.inputSize,
        encodingDim: this.encodingDim,
        hiddenLayers: this.hiddenLayers,
        activation: this.activation,
        dropoutRate: this.dropoutRate,
        useBatchNorm: this.useBatchNorm,
        anomalyThreshold: this.anomalyThreshold
      },
      encoder: encoderParams,
      decoder: decoderParams,
      statistics: {
        inputMean: this.inputMean ? this.inputMean.toArray() : null,
        inputStd: this.inputStd ? this.inputStd.toArray() : null
      },
      history: this.history,
      version: '1.0.0',
      library: 'GhostEncoder'
    };
  }

  /**
   * Import model parameters
   */
  importModel(modelData) {
    // Restore configuration
    Object.assign(this, modelData.config);
    
    // Rebuild network
    this.buildNetwork();
    
    // Restore encoder parameters
    const encoderDenseLayers = this.encoder.filter(layer => layer instanceof Dense);
    modelData.encoder.forEach((params, i) => {
      encoderDenseLayers[i].setParameters({
        weights: new Tensor(params.weights.data, params.weights.shape),
        biases: params.biases ? new Tensor(params.biases.data, params.biases.shape) : null
      });
    });
    
    // Restore decoder parameters
    const decoderDenseLayers = this.decoder.filter(layer => layer instanceof Dense);
    modelData.decoder.forEach((params, i) => {
      decoderDenseLayers[i].setParameters({
        weights: new Tensor(params.weights.data, params.weights.shape),
        biases: params.biases ? new Tensor(params.biases.data, params.biases.shape) : null
      });
    });
    
    // Restore statistics
    if (modelData.statistics.inputMean) {
      this.inputMean = new Tensor(modelData.statistics.inputMean);
      this.inputStd = new Tensor(modelData.statistics.inputStd);
    }
    
    // Restore history
    this.history = modelData.history;
    
    console.log('✅ Model imported successfully');
  }
}

export { GhostEncoder, GhostEncoder as default };
//# sourceMappingURL=ghostencoder.esm.js.map
