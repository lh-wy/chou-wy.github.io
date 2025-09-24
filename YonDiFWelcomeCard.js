(function (global, factory) {
	typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory(require('react'), require('@tinper/next-ui')) :
	typeof define === 'function' && define.amd ? define(['react', '@tinper/next-ui'], factory) :
	(global = global || self, global.YonDiFWelcomeCard = factory(global.React, global.TinperNext));
}(this, (function (React, nextUi) { 'use strict';

	var React__default = 'default' in React ? React['default'] : React;

	function createCommonjsModule(fn, basedir, module) {
		return module = {
		  path: basedir,
		  exports: {},
		  require: function (path, base) {
	      return commonjsRequire(path, (base === undefined || base === null) ? module.path : base);
	    }
		}, fn(module, module.exports), module.exports;
	}

	function commonjsRequire () {
		throw new Error('Dynamic requires are not currently supported by @rollup/plugin-commonjs');
	}

	var _global = createCommonjsModule(function (module) {
	// https://github.com/zloirock/core-js/issues/86#issuecomment-115759028
	var global = module.exports = typeof window != 'undefined' && window.Math == Math ? window : typeof self != 'undefined' && self.Math == Math ? self
	// eslint-disable-next-line no-new-func
	: Function('return this')();
	if (typeof __g == 'number') __g = global; // eslint-disable-line no-undef
	});

	var _core = createCommonjsModule(function (module) {
	var core = module.exports = {
	  version: '2.6.12'
	};
	if (typeof __e == 'number') __e = core; // eslint-disable-line no-undef
	});

	var _isObject = function (it) {
	  return typeof it === 'object' ? it !== null : typeof it === 'function';
	};

	var _anObject = function (it) {
	  if (!_isObject(it)) throw TypeError(it + ' is not an object!');
	  return it;
	};

	var _fails = function (exec) {
	  try {
	    return !!exec();
	  } catch (e) {
	    return true;
	  }
	};

	// Thank's IE8 for his funny defineProperty
	var _descriptors = !_fails(function () {
	  return Object.defineProperty({}, 'a', {
	    get: function () {
	      return 7;
	    }
	  }).a != 7;
	});

	var document$1 = _global.document;
	// typeof document.createElement is 'object' in old IE
	var is = _isObject(document$1) && _isObject(document$1.createElement);
	var _domCreate = function (it) {
	  return is ? document$1.createElement(it) : {};
	};

	var _ie8DomDefine = !_descriptors && !_fails(function () {
	  return Object.defineProperty(_domCreate('div'), 'a', {
	    get: function () {
	      return 7;
	    }
	  }).a != 7;
	});

	// 7.1.1 ToPrimitive(input [, PreferredType])

	// instead of the ES6 spec version, we didn't implement @@toPrimitive case
	// and the second argument - flag - preferred type is a string
	var _toPrimitive = function (it, S) {
	  if (!_isObject(it)) return it;
	  var fn, val;
	  if (S && typeof (fn = it.toString) == 'function' && !_isObject(val = fn.call(it))) return val;
	  if (typeof (fn = it.valueOf) == 'function' && !_isObject(val = fn.call(it))) return val;
	  if (!S && typeof (fn = it.toString) == 'function' && !_isObject(val = fn.call(it))) return val;
	  throw TypeError("Can't convert object to primitive value");
	};

	var dP = Object.defineProperty;
	var f = _descriptors ? Object.defineProperty : function defineProperty(O, P, Attributes) {
	  _anObject(O);
	  P = _toPrimitive(P, true);
	  _anObject(Attributes);
	  if (_ie8DomDefine) try {
	    return dP(O, P, Attributes);
	  } catch (e) {/* empty */}
	  if ('get' in Attributes || 'set' in Attributes) throw TypeError('Accessors not supported!');
	  if ('value' in Attributes) O[P] = Attributes.value;
	  return O;
	};

	var _objectDp = {
		f: f
	};

	var _propertyDesc = function (bitmap, value) {
	  return {
	    enumerable: !(bitmap & 1),
	    configurable: !(bitmap & 2),
	    writable: !(bitmap & 4),
	    value: value
	  };
	};

	var _hide = _descriptors ? function (object, key, value) {
	  return _objectDp.f(object, key, _propertyDesc(1, value));
	} : function (object, key, value) {
	  object[key] = value;
	  return object;
	};

	var hasOwnProperty = {}.hasOwnProperty;
	var _has = function (it, key) {
	  return hasOwnProperty.call(it, key);
	};

	var id = 0;
	var px = Math.random();
	var _uid = function (key) {
	  return 'Symbol('.concat(key === undefined ? '' : key, ')_', (++id + px).toString(36));
	};

	var _shared = createCommonjsModule(function (module) {
	var SHARED = '__core-js_shared__';
	var store = _global[SHARED] || (_global[SHARED] = {});
	(module.exports = function (key, value) {
	  return store[key] || (store[key] = value !== undefined ? value : {});
	})('versions', []).push({
	  version: _core.version,
	  mode:  'global',
	  copyright: '© 2020 Denis Pushkarev (zloirock.ru)'
	});
	});

	var _functionToString = _shared('native-function-to-string', Function.toString);

	var _redefine = createCommonjsModule(function (module) {
	var SRC = _uid('src');

	var TO_STRING = 'toString';
	var TPL = ('' + _functionToString).split(TO_STRING);
	_core.inspectSource = function (it) {
	  return _functionToString.call(it);
	};
	(module.exports = function (O, key, val, safe) {
	  var isFunction = typeof val == 'function';
	  if (isFunction) _has(val, 'name') || _hide(val, 'name', key);
	  if (O[key] === val) return;
	  if (isFunction) _has(val, SRC) || _hide(val, SRC, O[key] ? '' + O[key] : TPL.join(String(key)));
	  if (O === _global) {
	    O[key] = val;
	  } else if (!safe) {
	    delete O[key];
	    _hide(O, key, val);
	  } else if (O[key]) {
	    O[key] = val;
	  } else {
	    _hide(O, key, val);
	  }
	  // add fake Function#toString for correct work wrapped methods / constructors with methods like LoDash isNative
	})(Function.prototype, TO_STRING, function toString() {
	  return typeof this == 'function' && this[SRC] || _functionToString.call(this);
	});
	});

	var _aFunction = function (it) {
	  if (typeof it != 'function') throw TypeError(it + ' is not a function!');
	  return it;
	};

	// optional / simple context binding

	var _ctx = function (fn, that, length) {
	  _aFunction(fn);
	  if (that === undefined) return fn;
	  switch (length) {
	    case 1:
	      return function (a) {
	        return fn.call(that, a);
	      };
	    case 2:
	      return function (a, b) {
	        return fn.call(that, a, b);
	      };
	    case 3:
	      return function (a, b, c) {
	        return fn.call(that, a, b, c);
	      };
	  }
	  return function /* ...args */
	  () {
	    return fn.apply(that, arguments);
	  };
	};

	var PROTOTYPE = 'prototype';
	var $export = function (type, name, source) {
	  var IS_FORCED = type & $export.F;
	  var IS_GLOBAL = type & $export.G;
	  var IS_STATIC = type & $export.S;
	  var IS_PROTO = type & $export.P;
	  var IS_BIND = type & $export.B;
	  var target = IS_GLOBAL ? _global : IS_STATIC ? _global[name] || (_global[name] = {}) : (_global[name] || {})[PROTOTYPE];
	  var exports = IS_GLOBAL ? _core : _core[name] || (_core[name] = {});
	  var expProto = exports[PROTOTYPE] || (exports[PROTOTYPE] = {});
	  var key, own, out, exp;
	  if (IS_GLOBAL) source = name;
	  for (key in source) {
	    // contains in native
	    own = !IS_FORCED && target && target[key] !== undefined;
	    // export native or passed
	    out = (own ? target : source)[key];
	    // bind timers to global for call from export context
	    exp = IS_BIND && own ? _ctx(out, _global) : IS_PROTO && typeof out == 'function' ? _ctx(Function.call, out) : out;
	    // extend global
	    if (target) _redefine(target, key, out, type & $export.U);
	    // export
	    if (exports[key] != out) _hide(exports, key, exp);
	    if (IS_PROTO && expProto[key] != out) expProto[key] = out;
	  }
	};
	_global.core = _core;
	// type bitmap
	$export.F = 1; // forced
	$export.G = 2; // global
	$export.S = 4; // static
	$export.P = 8; // proto
	$export.B = 16; // bind
	$export.W = 32; // wrap
	$export.U = 64; // safe
	$export.R = 128; // real proto method for `library`
	var _export = $export;

	var toString = {}.toString;
	var _cof = function (it) {
	  return toString.call(it).slice(8, -1);
	};

	// fallback for non-array-like ES3 and non-enumerable old V8 strings

	// eslint-disable-next-line no-prototype-builtins
	var _iobject = Object('z').propertyIsEnumerable(0) ? Object : function (it) {
	  return _cof(it) == 'String' ? it.split('') : Object(it);
	};

	// 7.2.1 RequireObjectCoercible(argument)
	var _defined = function (it) {
	  if (it == undefined) throw TypeError("Can't call method on  " + it);
	  return it;
	};

	// 7.1.13 ToObject(argument)

	var _toObject = function (it) {
	  return Object(_defined(it));
	};

	// 7.1.4 ToInteger
	var ceil = Math.ceil;
	var floor = Math.floor;
	var _toInteger = function (it) {
	  return isNaN(it = +it) ? 0 : (it > 0 ? floor : ceil)(it);
	};

	// 7.1.15 ToLength

	var min = Math.min;
	var _toLength = function (it) {
	  return it > 0 ? min(_toInteger(it), 0x1fffffffffffff) : 0; // pow(2, 53) - 1 == 9007199254740991
	};

	// 7.2.2 IsArray(argument)

	var _isArray = Array.isArray || function isArray(arg) {
	  return _cof(arg) == 'Array';
	};

	var _wks = createCommonjsModule(function (module) {
	var store = _shared('wks');

	var Symbol = _global.Symbol;
	var USE_SYMBOL = typeof Symbol == 'function';
	var $exports = module.exports = function (name) {
	  return store[name] || (store[name] = USE_SYMBOL && Symbol[name] || (USE_SYMBOL ? Symbol : _uid)('Symbol.' + name));
	};
	$exports.store = store;
	});

	var SPECIES = _wks('species');
	var _arraySpeciesConstructor = function (original) {
	  var C;
	  if (_isArray(original)) {
	    C = original.constructor;
	    // cross-realm fallback
	    if (typeof C == 'function' && (C === Array || _isArray(C.prototype))) C = undefined;
	    if (_isObject(C)) {
	      C = C[SPECIES];
	      if (C === null) C = undefined;
	    }
	  }
	  return C === undefined ? Array : C;
	};

	// 9.4.2.3 ArraySpeciesCreate(originalArray, length)

	var _arraySpeciesCreate = function (original, length) {
	  return new (_arraySpeciesConstructor(original))(length);
	};

	// 0 -> Array#forEach
	// 1 -> Array#map
	// 2 -> Array#filter
	// 3 -> Array#some
	// 4 -> Array#every
	// 5 -> Array#find
	// 6 -> Array#findIndex





	var _arrayMethods = function (TYPE, $create) {
	  var IS_MAP = TYPE == 1;
	  var IS_FILTER = TYPE == 2;
	  var IS_SOME = TYPE == 3;
	  var IS_EVERY = TYPE == 4;
	  var IS_FIND_INDEX = TYPE == 6;
	  var NO_HOLES = TYPE == 5 || IS_FIND_INDEX;
	  var create = $create || _arraySpeciesCreate;
	  return function ($this, callbackfn, that) {
	    var O = _toObject($this);
	    var self = _iobject(O);
	    var f = _ctx(callbackfn, that, 3);
	    var length = _toLength(self.length);
	    var index = 0;
	    var result = IS_MAP ? create($this, length) : IS_FILTER ? create($this, 0) : undefined;
	    var val, res;
	    for (; length > index; index++) if (NO_HOLES || index in self) {
	      val = self[index];
	      res = f(val, index, O);
	      if (TYPE) {
	        if (IS_MAP) result[index] = res; // map
	        else if (res) switch (TYPE) {
	          case 3:
	            return true;
	          // some
	          case 5:
	            return val;
	          // find
	          case 6:
	            return index;
	          // findIndex
	          case 2:
	            result.push(val);
	          // filter
	        } else if (IS_EVERY) return false; // every
	      }
	    }
	    return IS_FIND_INDEX ? -1 : IS_SOME || IS_EVERY ? IS_EVERY : result;
	  };
	};

	var _strictMethod = function (method, arg) {
	  return !!method && _fails(function () {
	    // eslint-disable-next-line no-useless-call
	    arg ? method.call(null, function () {/* empty */}, 1) : method.call(null);
	  });
	};

	var $map = _arrayMethods(1);
	_export(_export.P + _export.F * !_strictMethod([].map, true), 'Array', {
	  // 22.1.3.15 / 15.4.4.19 Array.prototype.map(callbackfn [, thisArg])
	  map: function map(callbackfn /* , thisArg */) {
	    return $map(this, callbackfn, arguments[1]);
	  }
	});

	function styleInject(css, ref) {
	  if (ref === void 0) ref = {};
	  var insertAt = ref.insertAt;
	  if (!css || typeof document === 'undefined') {
	    return;
	  }
	  var head = document.head || document.getElementsByTagName('head')[0];
	  var style = document.createElement('style');
	  style.type = 'text/css';
	  if (insertAt === 'top') {
	    if (head.firstChild) {
	      head.insertBefore(style, head.firstChild);
	    } else {
	      head.appendChild(style);
	    }
	  } else {
	    head.appendChild(style);
	  }
	  if (style.styleSheet) {
	    style.styleSheet.cssText = css;
	  } else {
	    style.appendChild(document.createTextNode(css));
	  }
	}

	var css_248z = ".ipa-card-text-wrap {\n  padding: 16px;\n  background: #fff;\n  box-shadow: 0 2px 8px 0 rgba(0, 45, 59, 0.05882353);\n  border-radius: 8px;\n  max-width: 100%;\n  transition: all 0.3s ease;\n}\n/* 标题区样式 */\n.ipa-card-title {\n  display: flex;\n  align-items: center;\n  margin-bottom: 16px;\n  padding-bottom: 12px;\n  border-bottom: 1px solid #f0f0f0;\n}\n/* 通用类型标题区 */\n.ipa-card-title.normal-type {\n  justify-content: flex-start;\n  gap: 12px;\n}\n.ipa-card-title .title-icon {\n  width: 24px;\n  height: 24px;\n  border-radius: 4px;\n}\n.ipa-card-title .title-text {\n  margin: 0;\n  font-size: var(--bip-ai-font-size-h3, 16px);\n  font-weight: 600;\n  color: #333;\n  flex: 1;\n}\n/* 标题区状态样式 */\n.title-status {\n  padding: 2px 8px;\n  border-radius: 12px;\n  font-size: 12px;\n  background: #f0f0f0;\n  color: #666;\n  white-space: nowrap;\n}\n/* 带背景戳的状态样式 */\n.title-status.status-stamp {\n  position: relative;\n  padding: 4px 12px;\n  font-weight: 600;\n  color: #fff;\n  background: none;\n  overflow: hidden;\n  min-width: 40px;\n  text-align: center;\n}\n.title-status.status-stamp::before {\n  content: '';\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  border-radius: 12px;\n  opacity: 0.9;\n}\n/* 背景戳颜色 - 可以根据statusSignetColor属性动态设置 */\n.title-status.status-stamp[data-color=\"0\"]::before {\n  background-color: #ff6b6b;\n}\n.title-status.status-stamp[data-color=\"1\"]::before {\n  background-color: #4ecdc4;\n}\n.title-status.status-stamp[data-color=\"2\"]::before {\n  background-color: #ffd166;\n}\n.title-status.status-stamp[data-color=\"3\"]::before {\n  background-color: #6a0572;\n}\n.title-status.status-stamp[data-color=\"4\"]::before {\n  background-color: #1a535c;\n}\n/* 回复类型标题区 */\n.ipa-card-title.reply-type {\n  background: #f5f7fa;\n  padding: 12px;\n  border-radius: 6px;\n  margin-top: -4px;\n  margin-bottom: 12px;\n  border-bottom: none;\n}\n.reply-content {\n  display: flex;\n  align-items: center;\n  font-size: 13px;\n}\n.reply-user {\n  font-weight: 600;\n  color: #4096ff;\n  margin-right: 6px;\n}\n.reply-text {\n  color: #666;\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n/* 内容区域 */\n.ipa-card-content {\n  margin-bottom: 16px;\n  padding: 8px 0;\n}\n/* 内容区文本样式 */\n.content-text {\n  margin-bottom: 12px;\n  line-height: 1.5;\n}\n.content-text:last-child {\n  margin-bottom: 0;\n}\n/* 不同级别的文本样式 */\n.content-text.level-0 {\n  font-size: var(--bip-ai-font-size-p, 14px);\n  color: #333;\n  font-weight: 500;\n}\n.content-text.level-1 {\n  font-size: 13px;\n  color: #666;\n}\n.content-text.level-2 {\n  font-size: 12px;\n  color: #999;\n}\n/* 底部按钮组 */\n.ipa-card-footer {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  padding-top: 12px;\n  border-top: 1px solid #f0f0f0;\n}\n.ipa-card-footer .ipa-btn {\n  font-size: 12px;\n  padding: 4px 12px;\n}\n/* 空状态 */\n.ipa-card-empty {\n  text-align: center;\n  padding: 40px 20px;\n  color: #999;\n  font-size: var(--bip-ai-font-size-p, 14px);\n}\n/* 全屏模式 */\n.ipa-card-text-wrap.full-screen {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  max-width: none;\n  border-radius: 0;\n  z-index: 999;\n  overflow-y: auto;\n}\n/* 不同设备端的样式区分 */\n.yz-pc .ipa-card-text-wrap {\n  /* PC端特定样式 */\n  box-shadow: 0 4px 16px rgba(0, 45, 59, 0.1);\n}\n.yz-app .ipa-card-text-wrap {\n  /* APP端特定样式 */\n  box-shadow: none;\n  border: 1px solid #f0f0f0;\n}\n.yonMater-web4.3 .ipa-card-text-wrap {\n  /* Web端特定样式 */\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);\n}\n/* 响应式调整 */\n@media (max-width: 768px) {\n  .info-grid {\n    grid-template-columns: 1fr 1fr;\n    gap: 8px;\n  }\n  .info-section {\n    padding: 10px;\n  }\n  .info-section .info-icon {\n    font-size: 18px;\n  }\n  .info-section .info-text h4 {\n    font-size: 13px;\n  }\n  .info-section .info-text p {\n    font-size: 11px;\n  }\n}\n";
	styleInject(css_248z);

	var YonDiFWelcomeCard = function YonDiFWelcomeCard(props) {
	  var showData = props.showData,
	    xyCtx = props.xyCtx,
	    containerWidth = props.containerWidth,
	    fullScreen = props.fullScreen,
	    context = props.context;

	  // 检查是否为历史消息
	  var isHistory = (context === null || context === void 0 ? void 0 : context.history) || false;

	  // 处理按钮点击事件
	  var handleButtonClick = React.useCallback(function (button, action) {
	    if (window.xiaoyouRobot && window.xiaoyouRobot.postMessage) {
	      window.xiaoyouRobot.postMessage({
	        type: 'click',
	        data: {
	          action: action,
	          content: button.text || button
	        }
	      });
	    }

	    // 处理URL跳转
	    if (showData.url || showData.webUrl) {
	      var targetUrl = showData.webUrl || showData.url;
	      window.open(targetUrl, '_blank');
	    }
	  }, [showData]);

	  // 渲染标题区
	  var renderTitleZone = function renderTitleZone() {
	    var titleZone = showData.titleZone;
	    if (!titleZone) return null;
	    var type = titleZone.type,
	      icon = titleZone.icon,
	      title = titleZone.title,
	      status = titleZone.status,
	      statusStyle = titleZone.statusStyle,
	      statusSignetColor = titleZone.statusSignetColor,
	      reply = titleZone.reply;

	    // 类型2：回复类型
	    if (type === 2 && reply) {
	      return /*#__PURE__*/React__default.createElement("div", {
	        className: "ipa-card-title reply-type"
	      }, /*#__PURE__*/React__default.createElement("div", {
	        className: "reply-content"
	      }, /*#__PURE__*/React__default.createElement("span", {
	        className: "reply-user"
	      }, reply.replyUser || '用户', "\uFF1A"), /*#__PURE__*/React__default.createElement("span", {
	        className: "reply-text"
	      }, reply.replyText)));
	    }

	    // 类型0：通用类型
	    if (type === 0 || !type) {
	      return /*#__PURE__*/React__default.createElement("div", {
	        className: "ipa-card-title normal-type"
	      }, icon && /*#__PURE__*/React__default.createElement("img", {
	        src: icon,
	        alt: "\u6807\u9898\u56FE\u6807",
	        className: "title-icon"
	      }), title && /*#__PURE__*/React__default.createElement("h3", {
	        className: "title-text"
	      }, title), status && /*#__PURE__*/React__default.createElement("div", {
	        className: "title-status ".concat(statusStyle === 1 ? 'status-stamp' : ''),
	        "data-color": statusSignetColor || 0
	      }, status));
	    }
	    return null;
	  };

	  // 渲染内容区
	  var renderContentZone = function renderContentZone() {
	    var contentZone = showData.contentZone;
	    if (!contentZone || !Array.isArray(contentZone)) return null;
	    return /*#__PURE__*/React__default.createElement("div", {
	      className: "ipa-card-content"
	    }, contentZone.map(function (item, index) {
	      if (item.type === 'textView' && item.data) {
	        var _item$data = item.data,
	          level = _item$data.level,
	          text = _item$data.text;
	        return /*#__PURE__*/React__default.createElement("div", {
	          key: index,
	          className: "content-text level-".concat(level || 0)
	        }, text);
	      }
	      return null;
	    }));
	  };

	  // 渲染底部区
	  var renderBottomZone = function renderBottomZone() {
	    var bottomZone = showData.bottomZone;
	    if (!bottomZone || !bottomZone.button) return null;
	    var buttons = bottomZone.button;
	    return /*#__PURE__*/React__default.createElement("div", {
	      className: "ipa-card-footer"
	    }, Array.isArray(buttons) ? buttons.map(function (button, index) {
	      return /*#__PURE__*/React__default.createElement(nextUi.Button, {
	        key: index,
	        onClick: function onClick() {
	          return handleButtonClick(button, 'bottomButtonClick');
	        },
	        className: "ipa-btn",
	        disabled: isHistory
	      }, button.en_US || button.zh_CN || button.zh_HK || button.text);
	    }) : /*#__PURE__*/React__default.createElement(nextUi.Button, {
	      onClick: function onClick() {
	        return handleButtonClick(buttons, 'bottomButtonClick');
	      },
	      className: "ipa-btn",
	      disabled: isHistory
	    }, buttons.en_US || buttons.zh_CN || buttons.zh_HK || buttons.text));
	  };

	  // 检查showData是否存在
	  if (!showData) {
	    return /*#__PURE__*/React__default.createElement("div", {
	      className: "ipa-card-text-wrap",
	      style: {
	        maxWidth: containerWidth || 320
	      }
	    }, /*#__PURE__*/React__default.createElement("div", {
	      className: "ipa-card-empty"
	    }, "\u6682\u65E0\u6570\u636E"));
	  }
	  return /*#__PURE__*/React__default.createElement("div", {
	    className: "ipa-card-text-wrap ".concat(fullScreen ? 'full-screen' : ''),
	    style: {
	      maxWidth: containerWidth || 500
	    }
	  }, renderTitleZone(), renderContentZone(), renderBottomZone());
	};

	return YonDiFWelcomeCard;

})));
//# sourceMappingURL=YonDiFWelcomeCard.js.map
