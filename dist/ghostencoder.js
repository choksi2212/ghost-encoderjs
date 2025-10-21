(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
  typeof define === 'function' && define.amd ? define(['exports'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.GhostEncoder = {}));
})(this, (function (exports) { 'use strict';

  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  function _arrayWithHoles(r) {
    if (Array.isArray(r)) return r;
  }
  function _arrayWithoutHoles(r) {
    if (Array.isArray(r)) return _arrayLikeToArray(r);
  }
  function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
      var i = n[a](c),
        u = i.value;
    } catch (n) {
      return void e(n);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
  }
  function _asyncToGenerator(n) {
    return function () {
      var t = this,
        e = arguments;
      return new Promise(function (r, o) {
        var a = n.apply(t, e);
        function _next(n) {
          asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
        }
        function _throw(n) {
          asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
        }
        _next(void 0);
      });
    };
  }
  function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties(e, r) {
    for (var t = 0; t < r.length; t++) {
      var o = r[t];
      o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
  }
  function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
      writable: !1
    }), e;
  }
  function _createForOfIteratorHelper(r, e) {
    var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (!t) {
      if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
        t && (r = t);
        var n = 0,
          F = function () {};
        return {
          s: F,
          n: function () {
            return n >= r.length ? {
              done: !0
            } : {
              done: !1,
              value: r[n++]
            };
          },
          e: function (r) {
            throw r;
          },
          f: F
        };
      }
      throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var o,
      a = !0,
      u = !1;
    return {
      s: function () {
        t = t.call(r);
      },
      n: function () {
        var r = t.next();
        return a = r.done, r;
      },
      e: function (r) {
        u = !0, o = r;
      },
      f: function () {
        try {
          a || null == t.return || t.return();
        } finally {
          if (u) throw o;
        }
      }
    };
  }
  function _iterableToArray(r) {
    if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
  }
  function _iterableToArrayLimit(r, l) {
    var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (null != t) {
      var e,
        n,
        i,
        u,
        a = [],
        f = !0,
        o = !1;
      try {
        if (i = (t = t.call(r)).next, 0 === l) {
          if (Object(t) !== t) return;
          f = !1;
        } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
      } catch (r) {
        o = !0, n = r;
      } finally {
        try {
          if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
        } finally {
          if (o) throw n;
        }
      }
      return a;
    }
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _regenerator() {
    /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
    var e,
      t,
      r = "function" == typeof Symbol ? Symbol : {},
      n = r.iterator || "@@iterator",
      o = r.toStringTag || "@@toStringTag";
    function i(r, n, o, i) {
      var c = n && n.prototype instanceof Generator ? n : Generator,
        u = Object.create(c.prototype);
      return _regeneratorDefine(u, "_invoke", function (r, n, o) {
        var i,
          c,
          u,
          f = 0,
          p = o || [],
          y = !1,
          G = {
            p: 0,
            n: 0,
            v: e,
            a: d,
            f: d.bind(e, 4),
            d: function (t, r) {
              return i = t, c = 0, u = e, G.n = r, a;
            }
          };
        function d(r, n) {
          for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) {
            var o,
              i = p[t],
              d = G.p,
              l = i[2];
            r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
          }
          if (o || r > 1) return a;
          throw y = !0, n;
        }
        return function (o, p, l) {
          if (f > 1) throw TypeError("Generator is already running");
          for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) {
            i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
            try {
              if (f = 2, i) {
                if (c || (o = "next"), t = i[o]) {
                  if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                  if (!t.done) return t;
                  u = t.value, c < 2 && (c = 0);
                } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
                i = e;
              } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
            } catch (t) {
              i = e, c = 1, u = t;
            } finally {
              f = 1;
            }
          }
          return {
            value: t,
            done: y
          };
        };
      }(r, o, i), !0), u;
    }
    var a = {};
    function Generator() {}
    function GeneratorFunction() {}
    function GeneratorFunctionPrototype() {}
    t = Object.getPrototypeOf;
    var c = [][n] ? t(t([][n]())) : (_regeneratorDefine(t = {}, n, function () {
        return this;
      }), t),
      u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
    function f(e) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine(u), _regeneratorDefine(u, o, "Generator"), _regeneratorDefine(u, n, function () {
      return this;
    }), _regeneratorDefine(u, "toString", function () {
      return "[object Generator]";
    }), (_regenerator = function () {
      return {
        w: i,
        m: f
      };
    })();
  }
  function _regeneratorDefine(e, r, n, t) {
    var i = Object.defineProperty;
    try {
      i({}, "", {});
    } catch (e) {
      i = 0;
    }
    _regeneratorDefine = function (e, r, n, t) {
      function o(r, n) {
        _regeneratorDefine(e, r, function (e) {
          return this._invoke(r, n, e);
        });
      }
      r ? i ? i(e, r, {
        value: n,
        enumerable: !t,
        configurable: !t,
        writable: !t
      }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine(e, r, n, t);
  }
  function _slicedToArray(r, e) {
    return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
  }
  function _toConsumableArray(r) {
    return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
  }
  function _toPrimitive(t, r) {
    if ("object" != typeof t || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != typeof i) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == typeof i ? i : i + "";
  }
  function _unsupportedIterableToArray(r, a) {
    if (r) {
      if ("string" == typeof r) return _arrayLikeToArray(r, a);
      var t = {}.toString.call(r).slice(8, -1);
      return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
  }

  /**
   * GhostEncoder Tensor Module
   * Production-grade tensor operations for neural networks
   * Optimized for keystroke dynamics and biometric data
   * 
   * @module ghostencoder/tensor
   * @author Ghost Key Team
   * @license MIT
   */

  var Tensor = /*#__PURE__*/function () {
    function Tensor(data) {
      var shape = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
      _classCallCheck(this, Tensor);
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
    return _createClass(Tensor, [{
      key: "inferShape",
      value: function inferShape(arr) {
        var shape = [];
        var current = arr;
        while (Array.isArray(current)) {
          shape.push(current.length);
          current = current[0];
        }
        return shape;
      }

      /**
       * Reshape tensor
       */
    }, {
      key: "reshape",
      value: function reshape(newShape) {
        var newSize = newShape.reduce(function (a, b) {
          return a * b;
        }, 1);
        if (newSize !== this.size) {
          throw new Error('Cannot reshape: size mismatch');
        }
        return new Tensor(this.data, newShape);
      }

      /**
       * Get element at index
       */
    }, {
      key: "get",
      value: function get() {
        for (var _len = arguments.length, indices = new Array(_len), _key = 0; _key < _len; _key++) {
          indices[_key] = arguments[_key];
        }
        var index = this.computeIndex(indices);
        return this.data[index];
      }

      /**
       * Set element at index
       */
    }, {
      key: "set",
      value: function set(value) {
        for (var _len2 = arguments.length, indices = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
          indices[_key2 - 1] = arguments[_key2];
        }
        var index = this.computeIndex(indices);
        this.data[index] = value;
      }

      /**
       * Compute flat index from multi-dimensional indices
       * @private
       */
    }, {
      key: "computeIndex",
      value: function computeIndex(indices) {
        var index = 0;
        var stride = 1;
        for (var i = this.shape.length - 1; i >= 0; i--) {
          index += indices[i] * stride;
          stride *= this.shape[i];
        }
        return index;
      }

      /**
       * Matrix multiplication
       */
    }, {
      key: "matmul",
      value: function matmul(other) {
        if (this.ndim !== 2 || other.ndim !== 2) {
          throw new Error('matmul requires 2D tensors');
        }
        var _this$shape = _slicedToArray(this.shape, 2),
          m = _this$shape[0],
          k1 = _this$shape[1];
        var _other$shape = _slicedToArray(other.shape, 2),
          k2 = _other$shape[0],
          n = _other$shape[1];
        if (k1 !== k2) {
          throw new Error('Incompatible shapes for matmul');
        }
        var result = new Float32Array(m * n);
        for (var i = 0; i < m; i++) {
          for (var j = 0; j < n; j++) {
            var sum = 0;
            for (var k = 0; k < k1; k++) {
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
    }, {
      key: "add",
      value: function add(other) {
        if (other instanceof Tensor) {
          if (this.size !== other.size) {
            throw new Error('Tensor size mismatch');
          }
          var result = new Float32Array(this.size);
          for (var i = 0; i < this.size; i++) {
            result[i] = this.data[i] + other.data[i];
          }
          return new Tensor(result, this.shape);
        } else {
          // Scalar addition
          var _result = new Float32Array(this.size);
          for (var _i = 0; _i < this.size; _i++) {
            _result[_i] = this.data[_i] + other;
          }
          return new Tensor(_result, this.shape);
        }
      }

      /**
       * Element-wise subtraction
       */
    }, {
      key: "subtract",
      value: function subtract(other) {
        if (other instanceof Tensor) {
          var result = new Float32Array(this.size);
          for (var i = 0; i < this.size; i++) {
            result[i] = this.data[i] - other.data[i];
          }
          return new Tensor(result, this.shape);
        } else {
          var _result2 = new Float32Array(this.size);
          for (var _i2 = 0; _i2 < this.size; _i2++) {
            _result2[_i2] = this.data[_i2] - other;
          }
          return new Tensor(_result2, this.shape);
        }
      }

      /**
       * Element-wise multiplication
       */
    }, {
      key: "multiply",
      value: function multiply(other) {
        if (other instanceof Tensor) {
          var result = new Float32Array(this.size);
          for (var i = 0; i < this.size; i++) {
            result[i] = this.data[i] * other.data[i];
          }
          return new Tensor(result, this.shape);
        } else {
          var _result3 = new Float32Array(this.size);
          for (var _i3 = 0; _i3 < this.size; _i3++) {
            _result3[_i3] = this.data[_i3] * other;
          }
          return new Tensor(_result3, this.shape);
        }
      }

      /**
       * Element-wise division
       */
    }, {
      key: "divide",
      value: function divide(other) {
        if (other instanceof Tensor) {
          var result = new Float32Array(this.size);
          for (var i = 0; i < this.size; i++) {
            result[i] = this.data[i] / (other.data[i] + 1e-10);
          }
          return new Tensor(result, this.shape);
        } else {
          var _result4 = new Float32Array(this.size);
          for (var _i4 = 0; _i4 < this.size; _i4++) {
            _result4[_i4] = this.data[_i4] / (other + 1e-10);
          }
          return new Tensor(_result4, this.shape);
        }
      }

      /**
       * Transpose (2D only)
       */
    }, {
      key: "transpose",
      value: function transpose() {
        if (this.ndim !== 2) {
          throw new Error('transpose requires 2D tensor');
        }
        var _this$shape2 = _slicedToArray(this.shape, 2),
          m = _this$shape2[0],
          n = _this$shape2[1];
        var result = new Float32Array(this.size);
        for (var i = 0; i < m; i++) {
          for (var j = 0; j < n; j++) {
            result[j * m + i] = this.data[i * n + j];
          }
        }
        return new Tensor(result, [n, m]);
      }

      /**
       * Sum along axis
       */
    }, {
      key: "sum",
      value: function sum() {
        var axis = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
        if (axis === null) {
          return this.data.reduce(function (a, b) {
            return a + b;
          }, 0);
        }

        // Simplified: only support axis 0 for 2D
        if (this.ndim === 2 && axis === 0) {
          var _this$shape3 = _slicedToArray(this.shape, 2),
            m = _this$shape3[0],
            n = _this$shape3[1];
          var result = new Float32Array(n);
          for (var j = 0; j < n; j++) {
            var _sum = 0;
            for (var i = 0; i < m; i++) {
              _sum += this.data[i * n + j];
            }
            result[j] = _sum;
          }
          return new Tensor(result, [n]);
        }
        throw new Error('Unsupported axis');
      }

      /**
       * Mean along axis
       */
    }, {
      key: "mean",
      value: function mean() {
        var axis = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
        if (axis === null) {
          return this.sum() / this.size;
        }
        if (this.ndim === 2 && axis === 0) {
          var sumTensor = this.sum(axis);
          return sumTensor.multiply(1 / this.shape[0]);
        }
        throw new Error('Unsupported axis');
      }

      /**
       * Apply function element-wise
       */
    }, {
      key: "apply",
      value: function apply(fn) {
        var result = new Float32Array(this.size);
        for (var i = 0; i < this.size; i++) {
          result[i] = fn(this.data[i]);
        }
        return new Tensor(result, this.shape);
      }

      /**
       * Clone tensor
       */
    }, {
      key: "clone",
      value: function clone() {
        return new Tensor(new Float32Array(this.data), _toConsumableArray(this.shape));
      }

      /**
       * Convert to array
       */
    }, {
      key: "toArray",
      value: function toArray() {
        if (this.ndim === 1) {
          return Array.from(this.data);
        }
        if (this.ndim === 2) {
          var _this$shape4 = _slicedToArray(this.shape, 2),
            m = _this$shape4[0],
            n = _this$shape4[1];
          var result = [];
          for (var i = 0; i < m; i++) {
            result.push(Array.from(this.data.slice(i * n, (i + 1) * n)));
          }
          return result;
        }
        return Array.from(this.data);
      }

      /**
       * Create tensor filled with zeros
       */
    }], [{
      key: "zeros",
      value: function zeros(shape) {
        var size = shape.reduce(function (a, b) {
          return a * b;
        }, 1);
        return new Tensor(new Float32Array(size), shape);
      }

      /**
       * Create tensor filled with ones
       */
    }, {
      key: "ones",
      value: function ones(shape) {
        var size = shape.reduce(function (a, b) {
          return a * b;
        }, 1);
        var data = new Float32Array(size).fill(1);
        return new Tensor(data, shape);
      }

      /**
       * Create tensor with random values (Xavier initialization)
       */
    }, {
      key: "random",
      value: function random(shape) {
        var scale = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
        var size = shape.reduce(function (a, b) {
          return a * b;
        }, 1);
        var data = new Float32Array(size);

        // Xavier initialization
        var limit = Math.sqrt(6 / (shape[0] + (shape[1] || shape[0])));
        for (var i = 0; i < size; i++) {
          data[i] = (Math.random() * 2 - 1) * limit * scale;
        }
        return new Tensor(data, shape);
      }

      /**
       * Create tensor with He initialization (for ReLU)
       */
    }, {
      key: "heRandom",
      value: function heRandom(shape) {
        var size = shape.reduce(function (a, b) {
          return a * b;
        }, 1);
        var data = new Float32Array(size);

        // He initialization
        var std = Math.sqrt(2 / shape[0]);
        for (var i = 0; i < size; i++) {
          // Box-Muller transform for normal distribution
          var u1 = Math.random();
          var u2 = Math.random();
          var z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
          data[i] = z * std;
        }
        return new Tensor(data, shape);
      }
    }]);
  }();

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
  function leakyRelu(x) {
    var alpha = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0.01;
    return x > 0 ? x : alpha * x;
  }
  function leakyReluDerivative(x) {
    var alpha = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0.01;
    return x > 0 ? 1 : alpha;
  }

  /**
   * ELU (Exponential Linear Unit)
   * f(x) = x if x > 0, else alpha * (exp(x) - 1)
   */
  function elu(x) {
    var alpha = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1.0;
    return x > 0 ? x : alpha * (Math.exp(x) - 1);
  }
  function eluDerivative(x) {
    var alpha = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1.0;
    return x > 0 ? 1 : alpha * Math.exp(x);
  }

  /**
   * SELU (Scaled Exponential Linear Unit)
   * Self-normalizing activation function
   */
  function selu(x) {
    var alpha = 1.6732632423543772848170429916717;
    var scale = 1.0507009873554804934193349852946;
    return scale * (x > 0 ? x : alpha * (Math.exp(x) - 1));
  }
  function seluDerivative(x) {
    var alpha = 1.6732632423543772848170429916717;
    var scale = 1.0507009873554804934193349852946;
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
    var s = sigmoid(x);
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
    var t = Math.tanh(x);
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
    var s = sigmoid(x);
    return s + x * s * (1 - s);
  }

  /**
   * GELU (Gaussian Error Linear Unit)
   * f(x) ≈ 0.5 * x * (1 + tanh(sqrt(2/π) * (x + 0.044715 * x^3)))
   */
  function gelu(x) {
    var sqrt2OverPi = Math.sqrt(2 / Math.PI);
    return 0.5 * x * (1 + Math.tanh(sqrt2OverPi * (x + 0.044715 * Math.pow(x, 3))));
  }
  function geluDerivative(x) {
    var sqrt2OverPi = Math.sqrt(2 / Math.PI);
    var x3 = Math.pow(x, 3);
    var inner = sqrt2OverPi * (x + 0.044715 * x3);
    var tanhInner = Math.tanh(inner);
    var sech2 = 1 - tanhInner * tanhInner;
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
    var expX = Math.exp(x);
    var softplus = Math.log(1 + expX);
    var tanhSoftplus = Math.tanh(softplus);
    var sech2 = 1 - tanhSoftplus * tanhSoftplus;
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
    var activations = {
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
    var derivatives = {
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
   * Dense (Fully Connected) Layer
   */
  var Dense = /*#__PURE__*/function () {
    function Dense(inputSize, outputSize) {
      var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      _classCallCheck(this, Dense);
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
    return _createClass(Dense, [{
      key: "forward",
      value: function forward(input) {
        this.input = input;

        // Linear transformation: output = input @ weights + bias
        var output = input.matmul(this.weights);
        if (this.useBias) {
          // Broadcast bias addition
          var biasData = new Float32Array(output.size);
          var _output$shape = _slicedToArray(output.shape, 2),
            batchSize = _output$shape[0],
            features = _output$shape[1];
          for (var i = 0; i < batchSize; i++) {
            for (var j = 0; j < features; j++) {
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
    }, {
      key: "backward",
      value: function backward(outputGradient, learningRate) {
        // Apply activation derivative
        var activationGrad = this.output.apply(this.activationDerivative);
        var delta = outputGradient.multiply(activationGrad);

        // Compute weight gradients: input^T @ delta
        this.weightGradients = this.input.transpose().matmul(delta);

        // Compute bias gradients
        if (this.useBias) {
          this.biasGradients = delta.sum(0);
        }

        // Compute input gradient: delta @ weights^T
        var inputGradient = delta.matmul(this.weights.transpose());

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
    }, {
      key: "getParameters",
      value: function getParameters() {
        return {
          weights: this.weights.clone(),
          biases: this.useBias ? this.biases.clone() : null
        };
      }

      /**
       * Set parameters
       */
    }, {
      key: "setParameters",
      value: function setParameters(params) {
        this.weights = params.weights.clone();
        if (this.useBias && params.biases) {
          this.biases = params.biases.clone();
        }
      }
    }]);
  }();

  /**
   * Batch Normalization Layer
   */
  var BatchNormalization = /*#__PURE__*/function () {
    function BatchNormalization(numFeatures) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      _classCallCheck(this, BatchNormalization);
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
    return _createClass(BatchNormalization, [{
      key: "forward",
      value: function forward(input) {
        var training = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
        this.input = input;
        var _input$shape = _slicedToArray(input.shape, 2),
          batchSize = _input$shape[0],
          features = _input$shape[1];
        if (training) {
          // Compute batch statistics
          this.mean = input.mean(0);

          // Compute variance
          var centered = new Float32Array(input.size);
          for (var i = 0; i < batchSize; i++) {
            for (var j = 0; j < features; j++) {
              var idx = i * features + j;
              centered[idx] = input.data[idx] - this.mean.data[j];
            }
          }
          var centeredTensor = new Tensor(centered, input.shape);
          this.variance = centeredTensor.multiply(centeredTensor).mean(0);

          // Update running statistics
          this.runningMean = this.runningMean.multiply(this.momentum).add(this.mean.multiply(1 - this.momentum));
          this.runningVar = this.runningVar.multiply(this.momentum).add(this.variance.multiply(1 - this.momentum));
        } else {
          this.mean = this.runningMean;
          this.variance = this.runningVar;
        }

        // Normalize
        var normalized = new Float32Array(input.size);
        for (var _i = 0; _i < batchSize; _i++) {
          for (var _j = 0; _j < features; _j++) {
            var _idx = _i * features + _j;
            var std = Math.sqrt(this.variance.data[_j] + this.epsilon);
            normalized[_idx] = (input.data[_idx] - this.mean.data[_j]) / std;
          }
        }
        this.normalized = new Tensor(normalized, input.shape);

        // Scale and shift
        var output = new Float32Array(input.size);
        for (var _i2 = 0; _i2 < batchSize; _i2++) {
          for (var _j2 = 0; _j2 < features; _j2++) {
            var _idx2 = _i2 * features + _j2;
            output[_idx2] = this.gamma.data[_j2] * this.normalized.data[_idx2] + this.beta.data[_j2];
          }
        }
        return new Tensor(output, input.shape);
      }
    }]);
  }();

  /**
   * Dropout Layer (for regularization)
   */
  var Dropout = /*#__PURE__*/function () {
    function Dropout() {
      var rate = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0.5;
      _classCallCheck(this, Dropout);
      this.rate = rate;
      this.mask = null;
    }

    /**
     * Forward pass
     */
    return _createClass(Dropout, [{
      key: "forward",
      value: function forward(input) {
        var training = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
        if (!training) {
          return input;
        }

        // Create dropout mask
        var mask = new Float32Array(input.size);
        var scale = 1 / (1 - this.rate);
        for (var i = 0; i < input.size; i++) {
          mask[i] = Math.random() > this.rate ? scale : 0;
        }
        this.mask = new Tensor(mask, input.shape);
        return input.multiply(this.mask);
      }

      /**
       * Backward pass
       */
    }, {
      key: "backward",
      value: function backward(outputGradient) {
        return outputGradient.multiply(this.mask);
      }
    }]);
  }();

  var GhostEncoder = /*#__PURE__*/function () {
    function GhostEncoder() {
      var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      _classCallCheck(this, GhostEncoder);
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
    return _createClass(GhostEncoder, [{
      key: "buildNetwork",
      value: function buildNetwork() {
        this.encoder = [];
        this.decoder = [];

        // ==================== ENCODER ====================
        var prevSize = this.inputSize;
        for (var i = 0; i < this.hiddenLayers.length; i++) {
          var layerSize = this.hiddenLayers[i];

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
          activation: 'linear',
          // Linear activation for bottleneck
          useBias: true
        }));

        // ==================== DECODER ====================
        prevSize = this.encodingDim;

        // Mirror the encoder structure
        for (var _i = this.hiddenLayers.length - 1; _i >= 0; _i--) {
          var _layerSize = this.hiddenLayers[_i];

          // Dense layer
          this.decoder.push(new Dense(prevSize, _layerSize, {
            activation: this.activation,
            useBias: true
          }));

          // Batch normalization
          if (this.useBatchNorm) {
            this.decoder.push(new BatchNormalization(_layerSize));
          }

          // Dropout
          if (this.dropoutRate > 0) {
            this.decoder.push(new Dropout(this.dropoutRate));
          }
          prevSize = _layerSize;
        }

        // Output layer (reconstruction)
        this.decoder.push(new Dense(prevSize, this.inputSize, {
          activation: 'linear',
          // Linear for reconstruction
          useBias: true
        }));
        console.log("\uD83E\uDDE0 GhostEncoder Network Built:");
        console.log("   - Input: ".concat(this.inputSize));
        console.log("   - Hidden: ".concat(this.hiddenLayers.join(' → ')));
        console.log("   - Bottleneck: ".concat(this.encodingDim));
        console.log("   - Activation: ".concat(this.activation));
        console.log("   - Batch Norm: ".concat(this.useBatchNorm));
        console.log("   - Dropout: ".concat(this.dropoutRate));
        console.log("   - Total Encoder Layers: ".concat(this.encoder.length));
        console.log("   - Total Decoder Layers: ".concat(this.decoder.length));
      }

      /**
       * Normalize input data
       * @private
       */
    }, {
      key: "normalizeData",
      value: function normalizeData(data) {
        var tensor = new Tensor(data);
        if (!this.inputMean || !this.inputStd) {
          // Compute statistics
          this.inputMean = tensor.mean(0);
          var centered = new Float32Array(tensor.size);
          var _tensor$shape = _slicedToArray(tensor.shape, 2),
            _batchSize = _tensor$shape[0],
            _features = _tensor$shape[1];
          for (var i = 0; i < _batchSize; i++) {
            for (var j = 0; j < _features; j++) {
              var idx = i * _features + j;
              centered[idx] = tensor.data[idx] - this.inputMean.data[j];
            }
          }
          var centeredTensor = new Tensor(centered, tensor.shape);
          var variance = centeredTensor.multiply(centeredTensor).mean(0);
          this.inputStd = variance.apply(function (x) {
            return Math.sqrt(x + 1e-8);
          });
        }

        // Normalize
        var normalized = new Float32Array(tensor.size);
        var _tensor$shape2 = _slicedToArray(tensor.shape, 2),
          batchSize = _tensor$shape2[0],
          features = _tensor$shape2[1];
        for (var _i2 = 0; _i2 < batchSize; _i2++) {
          for (var _j = 0; _j < features; _j++) {
            var _idx = _i2 * features + _j;
            normalized[_idx] = (tensor.data[_idx] - this.inputMean.data[_j]) / this.inputStd.data[_j];
          }
        }
        return new Tensor(normalized, tensor.shape);
      }

      /**
       * Denormalize data
       * @private
       */
    }, {
      key: "denormalizeData",
      value: function denormalizeData(tensor) {
        if (!this.inputMean || !this.inputStd) {
          return tensor;
        }
        var denormalized = new Float32Array(tensor.size);
        var _tensor$shape3 = _slicedToArray(tensor.shape, 2),
          batchSize = _tensor$shape3[0],
          features = _tensor$shape3[1];
        for (var i = 0; i < batchSize; i++) {
          for (var j = 0; j < features; j++) {
            var idx = i * features + j;
            denormalized[idx] = tensor.data[idx] * this.inputStd.data[j] + this.inputMean.data[j];
          }
        }
        return new Tensor(denormalized, tensor.shape);
      }

      /**
       * Forward pass through encoder
       */
    }, {
      key: "encode",
      value: function encode(input) {
        var training = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
        var output = input;
        var _iterator = _createForOfIteratorHelper(this.encoder),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var layer = _step.value;
            if (layer instanceof BatchNormalization || layer instanceof Dropout) {
              output = layer.forward(output, training);
            } else {
              output = layer.forward(output);
            }
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        return output;
      }

      /**
       * Forward pass through decoder
       */
    }, {
      key: "decode",
      value: function decode(encoded) {
        var training = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
        var output = encoded;
        var _iterator2 = _createForOfIteratorHelper(this.decoder),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var layer = _step2.value;
            if (layer instanceof BatchNormalization || layer instanceof Dropout) {
              output = layer.forward(output, training);
            } else {
              output = layer.forward(output);
            }
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
        return output;
      }

      /**
       * Full forward pass (encode + decode)
       */
    }, {
      key: "forward",
      value: function forward(input) {
        var training = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
        var encoded = this.encode(input, training);
        var decoded = this.decode(encoded, training);
        return decoded;
      }

      /**
       * Compute reconstruction loss (MSE)
       * @private
       */
    }, {
      key: "computeLoss",
      value: function computeLoss(input, output) {
        var diff = input.subtract(output);
        var squaredDiff = diff.multiply(diff);
        return squaredDiff.mean();
      }

      /**
       * Train the autoencoder
       */
    }, {
      key: "train",
      value: (function () {
        var _train = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(data) {
          var options,
            epochs,
            batchSize,
            validationSplit,
            dataTensor,
            _dataTensor$shape,
            numSamples,
            features,
            splitIdx,
            trainData,
            valData,
            epoch,
            epochLoss,
            numBatches,
            indices,
            i,
            j,
            _ref,
            _i3,
            batchIndices,
            batchData,
            _j2,
            idx,
            k,
            batch,
            reconstructed,
            loss,
            gradient,
            _j3,
            _j4,
            valReconstructed,
            valLoss,
            _args = arguments;
          return _regenerator().w(function (_context) {
            while (1) switch (_context.n) {
              case 0:
                options = _args.length > 1 && _args[1] !== undefined ? _args[1] : {};
                console.log('🚀 Starting GhostEncoder training...');
                epochs = options.epochs || this.epochs;
                batchSize = options.batchSize || this.batchSize;
                validationSplit = options.validationSplit || this.validationSplit; // Convert to tensor and normalize
                dataTensor = this.normalizeData(data);
                _dataTensor$shape = _slicedToArray(dataTensor.shape, 2), numSamples = _dataTensor$shape[0], features = _dataTensor$shape[1]; // Split into training and validation
                splitIdx = Math.floor(numSamples * (1 - validationSplit));
                trainData = new Tensor(dataTensor.data.slice(0, splitIdx * features), [splitIdx, features]);
                valData = new Tensor(dataTensor.data.slice(splitIdx * features), [numSamples - splitIdx, features]);
                console.log("\uD83D\uDCCA Training samples: ".concat(splitIdx, ", Validation samples: ").concat(numSamples - splitIdx));

                // Training loop
                for (epoch = 0; epoch < epochs; epoch++) {
                  epochLoss = 0;
                  numBatches = 0; // Shuffle training data
                  indices = Array.from({
                    length: splitIdx
                  }, function (_, i) {
                    return i;
                  });
                  for (i = indices.length - 1; i > 0; i--) {
                    j = Math.floor(Math.random() * (i + 1));
                    _ref = [indices[j], indices[i]];
                    indices[i] = _ref[0];
                    indices[j] = _ref[1];
                  }

                  // Mini-batch training
                  for (_i3 = 0; _i3 < splitIdx; _i3 += batchSize) {
                    batchIndices = indices.slice(_i3, Math.min(_i3 + batchSize, splitIdx));
                    batchData = new Float32Array(batchIndices.length * features);
                    for (_j2 = 0; _j2 < batchIndices.length; _j2++) {
                      idx = batchIndices[_j2];
                      for (k = 0; k < features; k++) {
                        batchData[_j2 * features + k] = trainData.data[idx * features + k];
                      }
                    }
                    batch = new Tensor(batchData, [batchIndices.length, features]); // Forward pass
                    reconstructed = this.forward(batch, true); // Compute loss
                    loss = this.computeLoss(batch, reconstructed);
                    epochLoss += loss;
                    numBatches++;

                    // Backward pass (simplified - update only Dense layers)
                    gradient = batch.subtract(reconstructed).multiply(-2 / batch.size); // Backpropagate through decoder
                    for (_j3 = this.decoder.length - 1; _j3 >= 0; _j3--) {
                      if (this.decoder[_j3] instanceof Dense) {
                        gradient = this.decoder[_j3].backward(gradient, this.learningRate);
                      }
                    }

                    // Backpropagate through encoder
                    for (_j4 = this.encoder.length - 1; _j4 >= 0; _j4--) {
                      if (this.encoder[_j4] instanceof Dense) {
                        gradient = this.encoder[_j4].backward(gradient, this.learningRate);
                      }
                    }
                  }

                  // Validation
                  valReconstructed = this.forward(valData, false);
                  valLoss = this.computeLoss(valData, valReconstructed); // Record history
                  this.history.loss.push(epochLoss / numBatches);
                  this.history.valLoss.push(valLoss);

                  // Log progress
                  if ((epoch + 1) % 10 === 0 || epoch === 0) {
                    console.log("Epoch ".concat(epoch + 1, "/").concat(epochs, " - Loss: ").concat((epochLoss / numBatches).toFixed(6), ", Val Loss: ").concat(valLoss.toFixed(6)));
                  }
                }
                console.log('✅ Training complete!');
                return _context.a(2, this.history);
            }
          }, _callee, this);
        }));
        function train(_x) {
          return _train.apply(this, arguments);
        }
        return train;
      }()
      /**
       * Compute reconstruction error for anomaly detection
       */
      )
    }, {
      key: "computeReconstructionError",
      value: function computeReconstructionError(data) {
        // Normalize input
        var normalized = this.normalizeData([data]);

        // Forward pass
        var reconstructed = this.forward(normalized, false);

        // Denormalize
        var denormalized = this.denormalizeData(reconstructed);

        // Compute MSE
        var original = new Tensor([data]);
        var diff = original.subtract(denormalized);
        var squaredDiff = diff.multiply(diff);
        return squaredDiff.mean();
      }

      /**
       * Detect if input is anomalous (different user)
       */
    }, {
      key: "isAnomaly",
      value: function isAnomaly(data) {
        var threshold = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
        var error = this.computeReconstructionError(data);
        var thresh = threshold !== null ? threshold : this.anomalyThreshold;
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
    }, {
      key: "authenticate",
      value: function authenticate(data) {
        var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
        var threshold = options.threshold || this.anomalyThreshold;
        var result = this.isAnomaly(data, threshold);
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
    }, {
      key: "getEncoding",
      value: function getEncoding(data) {
        var normalized = this.normalizeData([data]);
        var encoded = this.encode(normalized, false);
        return encoded.toArray()[0];
      }

      /**
       * Export model parameters
       */
    }, {
      key: "exportModel",
      value: function exportModel() {
        var encoderParams = this.encoder.filter(function (layer) {
          return layer instanceof Dense;
        }).map(function (layer) {
          return layer.getParameters();
        });
        var decoderParams = this.decoder.filter(function (layer) {
          return layer instanceof Dense;
        }).map(function (layer) {
          return layer.getParameters();
        });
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
    }, {
      key: "importModel",
      value: function importModel(modelData) {
        // Restore configuration
        Object.assign(this, modelData.config);

        // Rebuild network
        this.buildNetwork();

        // Restore encoder parameters
        var encoderDenseLayers = this.encoder.filter(function (layer) {
          return layer instanceof Dense;
        });
        modelData.encoder.forEach(function (params, i) {
          encoderDenseLayers[i].setParameters({
            weights: new Tensor(params.weights.data, params.weights.shape),
            biases: params.biases ? new Tensor(params.biases.data, params.biases.shape) : null
          });
        });

        // Restore decoder parameters
        var decoderDenseLayers = this.decoder.filter(function (layer) {
          return layer instanceof Dense;
        });
        modelData.decoder.forEach(function (params, i) {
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
    }]);
  }();

  exports.GhostEncoder = GhostEncoder;
  exports.default = GhostEncoder;

  Object.defineProperty(exports, '__esModule', { value: true });

}));
//# sourceMappingURL=ghostencoder.js.map
