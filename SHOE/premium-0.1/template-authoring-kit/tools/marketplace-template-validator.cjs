#!/usr/bin/env node
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/adm-zip/util/constants.js
var require_constants = __commonJS({
  "node_modules/adm-zip/util/constants.js"(exports2, module2) {
    module2.exports = {
      /* The local file header */
      LOCHDR: 30,
      // LOC header size
      LOCSIG: 67324752,
      // "PK\003\004"
      LOCVER: 4,
      // version needed to extract
      LOCFLG: 6,
      // general purpose bit flag
      LOCHOW: 8,
      // compression method
      LOCTIM: 10,
      // modification time (2 bytes time, 2 bytes date)
      LOCCRC: 14,
      // uncompressed file crc-32 value
      LOCSIZ: 18,
      // compressed size
      LOCLEN: 22,
      // uncompressed size
      LOCNAM: 26,
      // filename length
      LOCEXT: 28,
      // extra field length
      /* The Data descriptor */
      EXTSIG: 134695760,
      // "PK\007\008"
      EXTHDR: 16,
      // EXT header size
      EXTCRC: 4,
      // uncompressed file crc-32 value
      EXTSIZ: 8,
      // compressed size
      EXTLEN: 12,
      // uncompressed size
      /* The central directory file header */
      CENHDR: 46,
      // CEN header size
      CENSIG: 33639248,
      // "PK\001\002"
      CENVEM: 4,
      // version made by
      CENVER: 6,
      // version needed to extract
      CENFLG: 8,
      // encrypt, decrypt flags
      CENHOW: 10,
      // compression method
      CENTIM: 12,
      // modification time (2 bytes time, 2 bytes date)
      CENCRC: 16,
      // uncompressed file crc-32 value
      CENSIZ: 20,
      // compressed size
      CENLEN: 24,
      // uncompressed size
      CENNAM: 28,
      // filename length
      CENEXT: 30,
      // extra field length
      CENCOM: 32,
      // file comment length
      CENDSK: 34,
      // volume number start
      CENATT: 36,
      // internal file attributes
      CENATX: 38,
      // external file attributes (host system dependent)
      CENOFF: 42,
      // LOC header offset
      /* The entries in the end of central directory */
      ENDHDR: 22,
      // END header size
      ENDSIG: 101010256,
      // "PK\005\006"
      ENDSUB: 8,
      // number of entries on this disk
      ENDTOT: 10,
      // total number of entries
      ENDSIZ: 12,
      // central directory size in bytes
      ENDOFF: 16,
      // offset of first CEN header
      ENDCOM: 20,
      // zip file comment length
      END64HDR: 20,
      // zip64 END header size
      END64SIG: 117853008,
      // zip64 Locator signature, "PK\006\007"
      END64START: 4,
      // number of the disk with the start of the zip64
      END64OFF: 8,
      // relative offset of the zip64 end of central directory
      END64NUMDISKS: 16,
      // total number of disks
      ZIP64SIG: 101075792,
      // zip64 signature, "PK\006\006"
      ZIP64HDR: 56,
      // zip64 record minimum size
      ZIP64LEAD: 12,
      // leading bytes at the start of the record, not counted by the value stored in ZIP64SIZE
      ZIP64SIZE: 4,
      // zip64 size of the central directory record
      ZIP64VEM: 12,
      // zip64 version made by
      ZIP64VER: 14,
      // zip64 version needed to extract
      ZIP64DSK: 16,
      // zip64 number of this disk
      ZIP64DSKDIR: 20,
      // number of the disk with the start of the record directory
      ZIP64SUB: 24,
      // number of entries on this disk
      ZIP64TOT: 32,
      // total number of entries
      ZIP64SIZB: 40,
      // zip64 central directory size in bytes
      ZIP64OFF: 48,
      // offset of start of central directory with respect to the starting disk number
      ZIP64EXTRA: 56,
      // extensible data sector
      /* Compression methods */
      STORED: 0,
      // no compression
      SHRUNK: 1,
      // shrunk
      REDUCED1: 2,
      // reduced with compression factor 1
      REDUCED2: 3,
      // reduced with compression factor 2
      REDUCED3: 4,
      // reduced with compression factor 3
      REDUCED4: 5,
      // reduced with compression factor 4
      IMPLODED: 6,
      // imploded
      // 7 reserved for Tokenizing compression algorithm
      DEFLATED: 8,
      // deflated
      ENHANCED_DEFLATED: 9,
      // enhanced deflated
      PKWARE: 10,
      // PKWare DCL imploded
      // 11 reserved by PKWARE
      BZIP2: 12,
      //  compressed using BZIP2
      // 13 reserved by PKWARE
      LZMA: 14,
      // LZMA
      // 15-17 reserved by PKWARE
      IBM_TERSE: 18,
      // compressed using IBM TERSE
      IBM_LZ77: 19,
      // IBM LZ77 z
      AES_ENCRYPT: 99,
      // WinZIP AES encryption method
      /* General purpose bit flag */
      // values can obtained with expression 2**bitnr
      FLG_ENC: 1,
      // Bit 0: encrypted file
      FLG_COMP1: 2,
      // Bit 1, compression option
      FLG_COMP2: 4,
      // Bit 2, compression option
      FLG_DESC: 8,
      // Bit 3, data descriptor
      FLG_ENH: 16,
      // Bit 4, enhanced deflating
      FLG_PATCH: 32,
      // Bit 5, indicates that the file is compressed patched data.
      FLG_STR: 64,
      // Bit 6, strong encryption (patented)
      // Bits 7-10: Currently unused.
      FLG_EFS: 2048,
      // Bit 11: Language encoding flag (EFS)
      // Bit 12: Reserved by PKWARE for enhanced compression.
      // Bit 13: encrypted the Central Directory (patented).
      // Bits 14-15: Reserved by PKWARE.
      FLG_MSK: 4096,
      // mask header values
      /* Load type */
      FILE: 2,
      BUFFER: 1,
      NONE: 0,
      /* 4.5 Extensible data fields */
      EF_ID: 0,
      EF_SIZE: 2,
      /* Header IDs */
      ID_ZIP64: 1,
      ID_AVINFO: 7,
      ID_PFS: 8,
      ID_OS2: 9,
      ID_NTFS: 10,
      ID_OPENVMS: 12,
      ID_UNIX: 13,
      ID_FORK: 14,
      ID_PATCH: 15,
      ID_X509_PKCS7: 20,
      ID_X509_CERTID_F: 21,
      ID_X509_CERTID_C: 22,
      ID_STRONGENC: 23,
      ID_RECORD_MGT: 24,
      ID_X509_PKCS7_RL: 25,
      ID_IBM1: 101,
      ID_IBM2: 102,
      ID_POSZIP: 18064,
      EF_ZIP64_OR_32: 4294967295,
      EF_ZIP64_OR_16: 65535,
      EF_ZIP64_SUNCOMP: 0,
      EF_ZIP64_SCOMP: 8,
      EF_ZIP64_RHO: 16,
      EF_ZIP64_DSN: 24
    };
  }
});

// node_modules/adm-zip/util/errors.js
var require_errors = __commonJS({
  "node_modules/adm-zip/util/errors.js"(exports2) {
    var errors = {
      /* Header error messages */
      INVALID_LOC: "Invalid LOC header (bad signature)",
      INVALID_CEN: "Invalid CEN header (bad signature)",
      INVALID_END: "Invalid END header (bad signature)",
      /* Descriptor */
      DESCRIPTOR_NOT_EXIST: "No descriptor present",
      DESCRIPTOR_UNKNOWN: "Unknown descriptor format",
      DESCRIPTOR_FAULTY: "Descriptor data is malformed",
      /* ZipEntry error messages*/
      NO_DATA: "Nothing to decompress",
      BAD_CRC: "CRC32 checksum failed {0}",
      FILE_IN_THE_WAY: "There is a file in the way: {0}",
      UNKNOWN_METHOD: "Invalid/unsupported compression method",
      /* Inflater error messages */
      AVAIL_DATA: "inflate::Available inflate data did not terminate",
      INVALID_DISTANCE: "inflate::Invalid literal/length or distance code in fixed or dynamic block",
      TO_MANY_CODES: "inflate::Dynamic block code description: too many length or distance codes",
      INVALID_REPEAT_LEN: "inflate::Dynamic block code description: repeat more than specified lengths",
      INVALID_REPEAT_FIRST: "inflate::Dynamic block code description: repeat lengths with no first length",
      INCOMPLETE_CODES: "inflate::Dynamic block code description: code lengths codes incomplete",
      INVALID_DYN_DISTANCE: "inflate::Dynamic block code description: invalid distance code lengths",
      INVALID_CODES_LEN: "inflate::Dynamic block code description: invalid literal/length code lengths",
      INVALID_STORE_BLOCK: "inflate::Stored block length did not match one's complement",
      INVALID_BLOCK_TYPE: "inflate::Invalid block type (type == 3)",
      /* ADM-ZIP error messages */
      CANT_EXTRACT_FILE: "Could not extract the file",
      CANT_OVERRIDE: "Target file already exists",
      DISK_ENTRY_TOO_LARGE: "Number of disk entries is too large",
      NO_ZIP: "No zip file was loaded",
      NO_ENTRY: "Entry doesn't exist",
      DIRECTORY_CONTENT_ERROR: "A directory cannot have content",
      FILE_NOT_FOUND: 'File not found: "{0}"',
      NOT_IMPLEMENTED: "Not implemented",
      INVALID_FILENAME: "Invalid filename",
      INVALID_FORMAT: "Invalid or unsupported zip format. No END header found",
      INVALID_PASS_PARAM: "Incompatible password parameter",
      WRONG_PASSWORD: "Wrong Password",
      /* ADM-ZIP */
      COMMENT_TOO_LONG: "Comment is too long",
      // Comment can be max 65535 bytes long (NOTE: some non-US characters may take more space)
      EXTRA_FIELD_PARSE_ERROR: "Extra field parsing error"
    };
    function E(message) {
      return function(...args) {
        if (args.length) {
          message = message.replace(/\{(\d)\}/g, (_, n) => args[n] || "");
        }
        return new Error("ADM-ZIP: " + message);
      };
    }
    for (const msg of Object.keys(errors)) {
      exports2[msg] = E(errors[msg]);
    }
  }
});

// node_modules/adm-zip/util/utils.js
var require_utils = __commonJS({
  "node_modules/adm-zip/util/utils.js"(exports2, module2) {
    var fsystem = require("fs");
    var pth = require("path");
    var Constants = require_constants();
    var Errors = require_errors();
    var isWin = typeof process === "object" && "win32" === process.platform;
    var is_Obj = (obj) => typeof obj === "object" && obj !== null;
    var crcTable = new Uint32Array(256).map((t, c) => {
      for (let k = 0; k < 8; k++) {
        if ((c & 1) !== 0) {
          c = 3988292384 ^ c >>> 1;
        } else {
          c >>>= 1;
        }
      }
      return c >>> 0;
    });
    function Utils(opts) {
      this.sep = pth.sep;
      this.fs = fsystem;
      if (is_Obj(opts)) {
        if (is_Obj(opts.fs) && typeof opts.fs.statSync === "function") {
          this.fs = opts.fs;
        }
      }
    }
    module2.exports = Utils;
    Utils.prototype.makeDir = function(folder) {
      const self = this;
      function mkdirSync(fpath) {
        let resolvedPath = fpath.split(self.sep)[0];
        fpath.split(self.sep).forEach(function(name) {
          if (!name || name.substr(-1, 1) === ":") return;
          resolvedPath += self.sep + name;
          var stat2;
          try {
            stat2 = self.fs.statSync(resolvedPath);
          } catch (e) {
            if (e.message && e.message.startsWith("ENOENT")) {
              self.fs.mkdirSync(resolvedPath);
            } else {
              throw e;
            }
          }
          if (stat2 && stat2.isFile()) throw Errors.FILE_IN_THE_WAY(`"${resolvedPath}"`);
        });
      }
      mkdirSync(folder);
    };
    Utils.prototype.writeFileTo = function(path, content, overwrite, attr) {
      const self = this;
      if (self.fs.existsSync(path)) {
        if (!overwrite) return false;
        var stat2 = self.fs.statSync(path);
        if (stat2.isDirectory()) {
          return false;
        }
      }
      var folder = pth.dirname(path);
      if (!self.fs.existsSync(folder)) {
        self.makeDir(folder);
      }
      var fd;
      try {
        fd = self.fs.openSync(path, "w", 438);
      } catch (e) {
        self.fs.chmodSync(path, 438);
        fd = self.fs.openSync(path, "w", 438);
      }
      if (fd) {
        try {
          self.fs.writeSync(fd, content, 0, content.length, 0);
        } finally {
          self.fs.closeSync(fd);
        }
      }
      self.fs.chmodSync(path, attr || 438);
      return true;
    };
    Utils.prototype.writeFileToAsync = function(path, content, overwrite, attr, callback) {
      if (typeof attr === "function") {
        callback = attr;
        attr = void 0;
      }
      const self = this;
      self.fs.exists(path, function(exist) {
        if (exist && !overwrite) return callback(false);
        self.fs.stat(path, function(err, stat2) {
          if (exist && stat2.isDirectory()) {
            return callback(false);
          }
          var folder = pth.dirname(path);
          self.fs.exists(folder, function(exists) {
            if (!exists) self.makeDir(folder);
            self.fs.open(path, "w", 438, function(err2, fd) {
              if (err2) {
                self.fs.chmod(path, 438, function() {
                  self.fs.open(path, "w", 438, function(err3, fd2) {
                    self.fs.write(fd2, content, 0, content.length, 0, function() {
                      self.fs.close(fd2, function() {
                        self.fs.chmod(path, attr || 438, function() {
                          callback(true);
                        });
                      });
                    });
                  });
                });
              } else if (fd) {
                self.fs.write(fd, content, 0, content.length, 0, function() {
                  self.fs.close(fd, function() {
                    self.fs.chmod(path, attr || 438, function() {
                      callback(true);
                    });
                  });
                });
              } else {
                self.fs.chmod(path, attr || 438, function() {
                  callback(true);
                });
              }
            });
          });
        });
      });
    };
    Utils.prototype.findFiles = function(path) {
      const self = this;
      function findSync(dir, pattern, recursive) {
        if (typeof pattern === "boolean") {
          recursive = pattern;
          pattern = void 0;
        }
        let files = [];
        self.fs.readdirSync(dir).forEach(function(file) {
          const path2 = pth.join(dir, file);
          const stat2 = self.fs.statSync(path2);
          if (!pattern || pattern.test(path2)) {
            files.push(pth.normalize(path2) + (stat2.isDirectory() ? self.sep : ""));
          }
          if (stat2.isDirectory() && recursive) files = files.concat(findSync(path2, pattern, recursive));
        });
        return files;
      }
      return findSync(path, void 0, true);
    };
    Utils.prototype.findFilesAsync = function(dir, cb) {
      const self = this;
      let results = [];
      self.fs.readdir(dir, function(err, list) {
        if (err) return cb(err);
        let list_length = list.length;
        if (!list_length) return cb(null, results);
        list.forEach(function(file) {
          file = pth.join(dir, file);
          self.fs.stat(file, function(err2, stat2) {
            if (err2) return cb(err2);
            if (stat2) {
              results.push(pth.normalize(file) + (stat2.isDirectory() ? self.sep : ""));
              if (stat2.isDirectory()) {
                self.findFilesAsync(file, function(err3, res) {
                  if (err3) return cb(err3);
                  results = results.concat(res);
                  if (!--list_length) cb(null, results);
                });
              } else {
                if (!--list_length) cb(null, results);
              }
            }
          });
        });
      });
    };
    Utils.prototype.getAttributes = function() {
    };
    Utils.prototype.setAttributes = function() {
    };
    Utils.crc32update = function(crc, byte) {
      return crcTable[(crc ^ byte) & 255] ^ crc >>> 8;
    };
    Utils.crc32 = function(buf) {
      if (typeof buf === "string") {
        buf = Buffer.from(buf, "utf8");
      }
      let len = buf.length;
      let crc = ~0;
      for (let off = 0; off < len; ) crc = Utils.crc32update(crc, buf[off++]);
      return ~crc >>> 0;
    };
    Utils.methodToString = function(method) {
      switch (method) {
        case Constants.STORED:
          return "STORED (" + method + ")";
        case Constants.DEFLATED:
          return "DEFLATED (" + method + ")";
        default:
          return "UNSUPPORTED (" + method + ")";
      }
    };
    Utils.canonical = function(path) {
      if (!path) return "";
      const safeSuffix = pth.posix.normalize("/" + path.split("\\").join("/"));
      return pth.join(".", safeSuffix);
    };
    Utils.zipnamefix = function(path) {
      if (!path) return "";
      const safeSuffix = pth.posix.normalize("/" + path.split("\\").join("/"));
      return pth.posix.join(".", safeSuffix);
    };
    Utils.findLast = function(arr, callback) {
      if (!Array.isArray(arr)) throw new TypeError("arr is not array");
      const len = arr.length >>> 0;
      for (let i = len - 1; i >= 0; i--) {
        if (callback(arr[i], i, arr)) {
          return arr[i];
        }
      }
      return void 0;
    };
    Utils.sanitize = function(prefix, name) {
      prefix = pth.resolve(pth.normalize(prefix));
      var parts = name.split("/");
      for (var i = 0, l = parts.length; i < l; i++) {
        var path = pth.normalize(pth.join(prefix, parts.slice(i, l).join(pth.sep)));
        if (path.indexOf(prefix) === 0) {
          return path;
        }
      }
      return pth.normalize(pth.join(prefix, pth.basename(name)));
    };
    Utils.toBuffer = function toBuffer(input, encoder) {
      if (Buffer.isBuffer(input)) {
        return input;
      } else if (input instanceof Uint8Array) {
        return Buffer.from(input);
      } else {
        return typeof input === "string" ? encoder(input) : Buffer.alloc(0);
      }
    };
    Utils.readBigUInt64LE = function(buffer, index) {
      const lo = buffer.readUInt32LE(index);
      const hi = buffer.readUInt32LE(index + 4);
      return hi * 4294967296 + lo;
    };
    Utils.fromDOS2Date = function(val) {
      return new Date((val >> 25 & 127) + 1980, Math.max((val >> 21 & 15) - 1, 0), Math.max(val >> 16 & 31, 1), val >> 11 & 31, val >> 5 & 63, (val & 31) << 1);
    };
    Utils.fromDate2DOS = function(val) {
      let date = 0;
      let time = 0;
      if (val.getFullYear() > 1979) {
        date = (val.getFullYear() - 1980 & 127) << 9 | val.getMonth() + 1 << 5 | val.getDate();
        time = val.getHours() << 11 | val.getMinutes() << 5 | val.getSeconds() >> 1;
      }
      return date << 16 | time;
    };
    Utils.isWin = isWin;
    Utils.crcTable = crcTable;
  }
});

// node_modules/adm-zip/util/fattr.js
var require_fattr = __commonJS({
  "node_modules/adm-zip/util/fattr.js"(exports2, module2) {
    var pth = require("path");
    module2.exports = function(path, { fs }) {
      var _path = path || "", _obj = newAttr(), _stat = null;
      function newAttr() {
        return {
          directory: false,
          readonly: false,
          hidden: false,
          executable: false,
          mtime: 0,
          atime: 0
        };
      }
      if (_path && fs.existsSync(_path)) {
        _stat = fs.statSync(_path);
        _obj.directory = _stat.isDirectory();
        _obj.mtime = _stat.mtime;
        _obj.atime = _stat.atime;
        _obj.executable = (73 & _stat.mode) !== 0;
        _obj.readonly = (128 & _stat.mode) === 0;
        _obj.hidden = pth.basename(_path)[0] === ".";
      } else {
        console.warn("Invalid path: " + _path);
      }
      return {
        get directory() {
          return _obj.directory;
        },
        get readOnly() {
          return _obj.readonly;
        },
        get hidden() {
          return _obj.hidden;
        },
        get mtime() {
          return _obj.mtime;
        },
        get atime() {
          return _obj.atime;
        },
        get executable() {
          return _obj.executable;
        },
        decodeAttributes: function() {
        },
        encodeAttributes: function() {
        },
        toJSON: function() {
          return {
            path: _path,
            isDirectory: _obj.directory,
            isReadOnly: _obj.readonly,
            isHidden: _obj.hidden,
            isExecutable: _obj.executable,
            mTime: _obj.mtime,
            aTime: _obj.atime
          };
        },
        toString: function() {
          return JSON.stringify(this.toJSON(), null, "	");
        }
      };
    };
  }
});

// node_modules/adm-zip/util/decoder.js
var require_decoder = __commonJS({
  "node_modules/adm-zip/util/decoder.js"(exports2, module2) {
    module2.exports = {
      efs: true,
      encode: (data) => Buffer.from(data, "utf8"),
      decode: (data) => data.toString("utf8")
    };
  }
});

// node_modules/adm-zip/util/index.js
var require_util = __commonJS({
  "node_modules/adm-zip/util/index.js"(exports2, module2) {
    module2.exports = require_utils();
    module2.exports.Constants = require_constants();
    module2.exports.Errors = require_errors();
    module2.exports.FileAttr = require_fattr();
    module2.exports.decoder = require_decoder();
  }
});

// node_modules/adm-zip/headers/entryHeader.js
var require_entryHeader = __commonJS({
  "node_modules/adm-zip/headers/entryHeader.js"(exports2, module2) {
    var Utils = require_util();
    var Constants = Utils.Constants;
    module2.exports = function() {
      var _verMade = 20, _version = 10, _flags = 0, _method = 0, _time = 0, _crc = 0, _compressedSize = 0, _size = 0, _fnameLen = 0, _extraLen = 0, _comLen = 0, _diskStart = 0, _inattr = 0, _attr = 0, _offset = 0;
      _verMade |= Utils.isWin ? 2560 : 768;
      _flags |= Constants.FLG_EFS;
      const _localHeader = {
        extraLen: 0
      };
      const uint32 = (val) => Math.max(0, val) >>> 0;
      const uint16 = (val) => Math.max(0, val) & 65535;
      const uint8 = (val) => Math.max(0, val) & 255;
      _time = Utils.fromDate2DOS(/* @__PURE__ */ new Date());
      return {
        get made() {
          return _verMade;
        },
        set made(val) {
          _verMade = val;
        },
        get version() {
          return _version;
        },
        set version(val) {
          _version = val;
        },
        get flags() {
          return _flags;
        },
        set flags(val) {
          _flags = val;
        },
        get flags_efs() {
          return (_flags & Constants.FLG_EFS) > 0;
        },
        set flags_efs(val) {
          if (val) {
            _flags |= Constants.FLG_EFS;
          } else {
            _flags &= ~Constants.FLG_EFS;
          }
        },
        get flags_desc() {
          return (_flags & Constants.FLG_DESC) > 0;
        },
        set flags_desc(val) {
          if (val) {
            _flags |= Constants.FLG_DESC;
          } else {
            _flags &= ~Constants.FLG_DESC;
          }
        },
        get method() {
          return _method;
        },
        set method(val) {
          switch (val) {
            case Constants.STORED:
              this.version = 10;
            case Constants.DEFLATED:
            default:
              this.version = 20;
          }
          _method = val;
        },
        get time() {
          return Utils.fromDOS2Date(this.timeval);
        },
        set time(val) {
          val = new Date(val);
          this.timeval = Utils.fromDate2DOS(val);
        },
        get timeval() {
          return _time;
        },
        set timeval(val) {
          _time = uint32(val);
        },
        get timeHighByte() {
          return uint8(_time >>> 8);
        },
        get crc() {
          return _crc;
        },
        set crc(val) {
          _crc = uint32(val);
        },
        get compressedSize() {
          return _compressedSize;
        },
        set compressedSize(val) {
          _compressedSize = uint32(val);
        },
        get size() {
          return _size;
        },
        set size(val) {
          _size = uint32(val);
        },
        get fileNameLength() {
          return _fnameLen;
        },
        set fileNameLength(val) {
          _fnameLen = val;
        },
        get extraLength() {
          return _extraLen;
        },
        set extraLength(val) {
          _extraLen = val;
        },
        get extraLocalLength() {
          return _localHeader.extraLen;
        },
        set extraLocalLength(val) {
          _localHeader.extraLen = val;
        },
        get commentLength() {
          return _comLen;
        },
        set commentLength(val) {
          _comLen = val;
        },
        get diskNumStart() {
          return _diskStart;
        },
        set diskNumStart(val) {
          _diskStart = uint32(val);
        },
        get inAttr() {
          return _inattr;
        },
        set inAttr(val) {
          _inattr = uint32(val);
        },
        get attr() {
          return _attr;
        },
        set attr(val) {
          _attr = uint32(val);
        },
        // get Unix file permissions
        get fileAttr() {
          return (_attr || 0) >> 16 & 4095;
        },
        get offset() {
          return _offset;
        },
        set offset(val) {
          _offset = uint32(val);
        },
        get encrypted() {
          return (_flags & Constants.FLG_ENC) === Constants.FLG_ENC;
        },
        get centralHeaderSize() {
          return Constants.CENHDR + _fnameLen + _extraLen + _comLen;
        },
        get realDataOffset() {
          return _offset + Constants.LOCHDR + _localHeader.fnameLen + _localHeader.extraLen;
        },
        get localHeader() {
          return _localHeader;
        },
        loadLocalHeaderFromBinary: function(input) {
          var data = input.slice(_offset, _offset + Constants.LOCHDR);
          if (data.readUInt32LE(0) !== Constants.LOCSIG) {
            throw Utils.Errors.INVALID_LOC();
          }
          _localHeader.version = data.readUInt16LE(Constants.LOCVER);
          _localHeader.flags = data.readUInt16LE(Constants.LOCFLG);
          _localHeader.flags_desc = (_localHeader.flags & Constants.FLG_DESC) > 0;
          _localHeader.method = data.readUInt16LE(Constants.LOCHOW);
          _localHeader.time = data.readUInt32LE(Constants.LOCTIM);
          _localHeader.crc = data.readUInt32LE(Constants.LOCCRC);
          _localHeader.compressedSize = data.readUInt32LE(Constants.LOCSIZ);
          _localHeader.size = data.readUInt32LE(Constants.LOCLEN);
          _localHeader.fnameLen = data.readUInt16LE(Constants.LOCNAM);
          _localHeader.extraLen = data.readUInt16LE(Constants.LOCEXT);
          const extraStart = _offset + Constants.LOCHDR + _localHeader.fnameLen;
          const extraEnd = extraStart + _localHeader.extraLen;
          return input.slice(extraStart, extraEnd);
        },
        loadFromBinary: function(data) {
          if (data.length !== Constants.CENHDR || data.readUInt32LE(0) !== Constants.CENSIG) {
            throw Utils.Errors.INVALID_CEN();
          }
          _verMade = data.readUInt16LE(Constants.CENVEM);
          _version = data.readUInt16LE(Constants.CENVER);
          _flags = data.readUInt16LE(Constants.CENFLG);
          _method = data.readUInt16LE(Constants.CENHOW);
          _time = data.readUInt32LE(Constants.CENTIM);
          _crc = data.readUInt32LE(Constants.CENCRC);
          _compressedSize = data.readUInt32LE(Constants.CENSIZ);
          _size = data.readUInt32LE(Constants.CENLEN);
          _fnameLen = data.readUInt16LE(Constants.CENNAM);
          _extraLen = data.readUInt16LE(Constants.CENEXT);
          _comLen = data.readUInt16LE(Constants.CENCOM);
          _diskStart = data.readUInt16LE(Constants.CENDSK);
          _inattr = data.readUInt16LE(Constants.CENATT);
          _attr = data.readUInt32LE(Constants.CENATX);
          _offset = data.readUInt32LE(Constants.CENOFF);
        },
        localHeaderToBinary: function() {
          var data = Buffer.alloc(Constants.LOCHDR);
          data.writeUInt32LE(Constants.LOCSIG, 0);
          data.writeUInt16LE(_version, Constants.LOCVER);
          data.writeUInt16LE(_flags, Constants.LOCFLG);
          data.writeUInt16LE(_method, Constants.LOCHOW);
          data.writeUInt32LE(_time, Constants.LOCTIM);
          data.writeUInt32LE(_crc, Constants.LOCCRC);
          data.writeUInt32LE(_compressedSize, Constants.LOCSIZ);
          data.writeUInt32LE(_size, Constants.LOCLEN);
          data.writeUInt16LE(_fnameLen, Constants.LOCNAM);
          data.writeUInt16LE(_localHeader.extraLen, Constants.LOCEXT);
          return data;
        },
        centralHeaderToBinary: function() {
          var data = Buffer.alloc(Constants.CENHDR + _fnameLen + _extraLen + _comLen);
          data.writeUInt32LE(Constants.CENSIG, 0);
          data.writeUInt16LE(_verMade, Constants.CENVEM);
          data.writeUInt16LE(_version, Constants.CENVER);
          data.writeUInt16LE(_flags, Constants.CENFLG);
          data.writeUInt16LE(_method, Constants.CENHOW);
          data.writeUInt32LE(_time, Constants.CENTIM);
          data.writeUInt32LE(_crc, Constants.CENCRC);
          data.writeUInt32LE(_compressedSize, Constants.CENSIZ);
          data.writeUInt32LE(_size, Constants.CENLEN);
          data.writeUInt16LE(_fnameLen, Constants.CENNAM);
          data.writeUInt16LE(_extraLen, Constants.CENEXT);
          data.writeUInt16LE(_comLen, Constants.CENCOM);
          data.writeUInt16LE(_diskStart, Constants.CENDSK);
          data.writeUInt16LE(_inattr, Constants.CENATT);
          data.writeUInt32LE(_attr, Constants.CENATX);
          data.writeUInt32LE(_offset, Constants.CENOFF);
          return data;
        },
        toJSON: function() {
          const bytes = function(nr) {
            return nr + " bytes";
          };
          return {
            made: _verMade,
            version: _version,
            flags: _flags,
            method: Utils.methodToString(_method),
            time: this.time,
            crc: "0x" + _crc.toString(16).toUpperCase(),
            compressedSize: bytes(_compressedSize),
            size: bytes(_size),
            fileNameLength: bytes(_fnameLen),
            extraLength: bytes(_extraLen),
            commentLength: bytes(_comLen),
            diskNumStart: _diskStart,
            inAttr: _inattr,
            attr: _attr,
            offset: _offset,
            centralHeaderSize: bytes(Constants.CENHDR + _fnameLen + _extraLen + _comLen)
          };
        },
        toString: function() {
          return JSON.stringify(this.toJSON(), null, "	");
        }
      };
    };
  }
});

// node_modules/adm-zip/headers/mainHeader.js
var require_mainHeader = __commonJS({
  "node_modules/adm-zip/headers/mainHeader.js"(exports2, module2) {
    var Utils = require_util();
    var Constants = Utils.Constants;
    module2.exports = function() {
      var _volumeEntries = 0, _totalEntries = 0, _size = 0, _offset = 0, _commentLength = 0;
      return {
        get diskEntries() {
          return _volumeEntries;
        },
        set diskEntries(val) {
          _volumeEntries = _totalEntries = val;
        },
        get totalEntries() {
          return _totalEntries;
        },
        set totalEntries(val) {
          _totalEntries = _volumeEntries = val;
        },
        get size() {
          return _size;
        },
        set size(val) {
          _size = val;
        },
        get offset() {
          return _offset;
        },
        set offset(val) {
          _offset = val;
        },
        get commentLength() {
          return _commentLength;
        },
        set commentLength(val) {
          _commentLength = val;
        },
        get mainHeaderSize() {
          return Constants.ENDHDR + _commentLength;
        },
        loadFromBinary: function(data) {
          if ((data.length !== Constants.ENDHDR || data.readUInt32LE(0) !== Constants.ENDSIG) && (data.length < Constants.ZIP64HDR || data.readUInt32LE(0) !== Constants.ZIP64SIG)) {
            throw Utils.Errors.INVALID_END();
          }
          if (data.readUInt32LE(0) === Constants.ENDSIG) {
            _volumeEntries = data.readUInt16LE(Constants.ENDSUB);
            _totalEntries = data.readUInt16LE(Constants.ENDTOT);
            _size = data.readUInt32LE(Constants.ENDSIZ);
            _offset = data.readUInt32LE(Constants.ENDOFF);
            _commentLength = data.readUInt16LE(Constants.ENDCOM);
          } else {
            _volumeEntries = Utils.readBigUInt64LE(data, Constants.ZIP64SUB);
            _totalEntries = Utils.readBigUInt64LE(data, Constants.ZIP64TOT);
            _size = Utils.readBigUInt64LE(data, Constants.ZIP64SIZE);
            _offset = Utils.readBigUInt64LE(data, Constants.ZIP64OFF);
            _commentLength = 0;
          }
        },
        toBinary: function() {
          var b = Buffer.alloc(Constants.ENDHDR + _commentLength);
          b.writeUInt32LE(Constants.ENDSIG, 0);
          b.writeUInt32LE(0, 4);
          b.writeUInt16LE(_volumeEntries, Constants.ENDSUB);
          b.writeUInt16LE(_totalEntries, Constants.ENDTOT);
          b.writeUInt32LE(_size, Constants.ENDSIZ);
          b.writeUInt32LE(_offset, Constants.ENDOFF);
          b.writeUInt16LE(_commentLength, Constants.ENDCOM);
          b.fill(" ", Constants.ENDHDR);
          return b;
        },
        toJSON: function() {
          const offset = function(nr, len) {
            let offs = nr.toString(16).toUpperCase();
            while (offs.length < len) offs = "0" + offs;
            return "0x" + offs;
          };
          return {
            diskEntries: _volumeEntries,
            totalEntries: _totalEntries,
            size: _size + " bytes",
            offset: offset(_offset, 4),
            commentLength: _commentLength
          };
        },
        toString: function() {
          return JSON.stringify(this.toJSON(), null, "	");
        }
      };
    };
  }
});

// node_modules/adm-zip/headers/index.js
var require_headers = __commonJS({
  "node_modules/adm-zip/headers/index.js"(exports2) {
    exports2.EntryHeader = require_entryHeader();
    exports2.MainHeader = require_mainHeader();
  }
});

// node_modules/adm-zip/methods/deflater.js
var require_deflater = __commonJS({
  "node_modules/adm-zip/methods/deflater.js"(exports2, module2) {
    module2.exports = function(inbuf) {
      var zlib = require("zlib");
      var opts = { chunkSize: (parseInt(inbuf.length / 1024) + 1) * 1024 };
      return {
        deflate: function() {
          return zlib.deflateRawSync(inbuf, opts);
        },
        deflateAsync: function(callback) {
          var tmp = zlib.createDeflateRaw(opts), parts = [], total = 0;
          tmp.on("data", function(data) {
            parts.push(data);
            total += data.length;
          });
          tmp.on("end", function() {
            var buf = Buffer.alloc(total), written = 0;
            buf.fill(0);
            for (var i = 0; i < parts.length; i++) {
              var part = parts[i];
              part.copy(buf, written);
              written += part.length;
            }
            callback && callback(buf);
          });
          tmp.end(inbuf);
        }
      };
    };
  }
});

// node_modules/adm-zip/methods/inflater.js
var require_inflater = __commonJS({
  "node_modules/adm-zip/methods/inflater.js"(exports2, module2) {
    var version = +(process.versions ? process.versions.node : "").split(".")[0] || 0;
    module2.exports = function(inbuf, expectedLength) {
      var zlib = require("zlib");
      const option = version >= 15 && expectedLength > 0 ? { maxOutputLength: expectedLength } : {};
      return {
        inflate: function() {
          return zlib.inflateRawSync(inbuf, option);
        },
        inflateAsync: function(callback) {
          var tmp = zlib.createInflateRaw(option), parts = [], total = 0;
          tmp.on("data", function(data) {
            parts.push(data);
            total += data.length;
          });
          tmp.on("end", function() {
            var buf = Buffer.alloc(total), written = 0;
            buf.fill(0);
            for (var i = 0; i < parts.length; i++) {
              var part = parts[i];
              part.copy(buf, written);
              written += part.length;
            }
            callback && callback(buf);
          });
          tmp.end(inbuf);
        }
      };
    };
  }
});

// node_modules/adm-zip/methods/zipcrypto.js
var require_zipcrypto = __commonJS({
  "node_modules/adm-zip/methods/zipcrypto.js"(exports2, module2) {
    "use strict";
    var { randomFillSync } = require("crypto");
    var Errors = require_errors();
    var crctable = new Uint32Array(256).map((t, crc) => {
      for (let j = 0; j < 8; j++) {
        if (0 !== (crc & 1)) {
          crc = crc >>> 1 ^ 3988292384;
        } else {
          crc >>>= 1;
        }
      }
      return crc >>> 0;
    });
    var uMul = (a, b) => Math.imul(a, b) >>> 0;
    var crc32update = (pCrc32, bval) => {
      return crctable[(pCrc32 ^ bval) & 255] ^ pCrc32 >>> 8;
    };
    var genSalt = () => {
      if ("function" === typeof randomFillSync) {
        return randomFillSync(Buffer.alloc(12));
      } else {
        return genSalt.node();
      }
    };
    genSalt.node = () => {
      const salt = Buffer.alloc(12);
      const len = salt.length;
      for (let i = 0; i < len; i++) salt[i] = Math.random() * 256 & 255;
      return salt;
    };
    var config = {
      genSalt
    };
    function Initkeys(pw) {
      const pass = Buffer.isBuffer(pw) ? pw : Buffer.from(pw);
      this.keys = new Uint32Array([305419896, 591751049, 878082192]);
      for (let i = 0; i < pass.length; i++) {
        this.updateKeys(pass[i]);
      }
    }
    Initkeys.prototype.updateKeys = function(byteValue) {
      const keys = this.keys;
      keys[0] = crc32update(keys[0], byteValue);
      keys[1] += keys[0] & 255;
      keys[1] = uMul(keys[1], 134775813) + 1;
      keys[2] = crc32update(keys[2], keys[1] >>> 24);
      return byteValue;
    };
    Initkeys.prototype.next = function() {
      const k = (this.keys[2] | 2) >>> 0;
      return uMul(k, k ^ 1) >> 8 & 255;
    };
    function make_decrypter(pwd) {
      const keys = new Initkeys(pwd);
      return function(data) {
        const result = Buffer.alloc(data.length);
        let pos = 0;
        for (let c of data) {
          result[pos++] = keys.updateKeys(c ^ keys.next());
        }
        return result;
      };
    }
    function make_encrypter(pwd) {
      const keys = new Initkeys(pwd);
      return function(data, result, pos = 0) {
        if (!result) result = Buffer.alloc(data.length);
        for (let c of data) {
          const k = keys.next();
          result[pos++] = c ^ k;
          keys.updateKeys(c);
        }
        return result;
      };
    }
    function decrypt(data, header, pwd) {
      if (!data || !Buffer.isBuffer(data) || data.length < 12) {
        return Buffer.alloc(0);
      }
      const decrypter = make_decrypter(pwd);
      const salt = decrypter(data.slice(0, 12));
      const verifyByte = (header.flags & 8) === 8 ? header.timeHighByte : header.crc >>> 24;
      if (salt[11] !== verifyByte) {
        throw Errors.WRONG_PASSWORD();
      }
      return decrypter(data.slice(12));
    }
    function _salter(data) {
      if (Buffer.isBuffer(data) && data.length >= 12) {
        config.genSalt = function() {
          return data.slice(0, 12);
        };
      } else if (data === "node") {
        config.genSalt = genSalt.node;
      } else {
        config.genSalt = genSalt;
      }
    }
    function encrypt(data, header, pwd, oldlike = false) {
      if (data == null) data = Buffer.alloc(0);
      if (!Buffer.isBuffer(data)) data = Buffer.from(data.toString());
      const encrypter = make_encrypter(pwd);
      const salt = config.genSalt();
      salt[11] = header.crc >>> 24 & 255;
      if (oldlike) salt[10] = header.crc >>> 16 & 255;
      const result = Buffer.alloc(data.length + 12);
      encrypter(salt, result);
      return encrypter(data, result, 12);
    }
    module2.exports = { decrypt, encrypt, _salter };
  }
});

// node_modules/adm-zip/methods/index.js
var require_methods = __commonJS({
  "node_modules/adm-zip/methods/index.js"(exports2) {
    exports2.Deflater = require_deflater();
    exports2.Inflater = require_inflater();
    exports2.ZipCrypto = require_zipcrypto();
  }
});

// node_modules/adm-zip/zipEntry.js
var require_zipEntry = __commonJS({
  "node_modules/adm-zip/zipEntry.js"(exports2, module2) {
    var Utils = require_util();
    var Headers = require_headers();
    var Constants = Utils.Constants;
    var Methods = require_methods();
    module2.exports = function(options, input) {
      var _centralHeader = new Headers.EntryHeader(), _entryName = Buffer.alloc(0), _comment = Buffer.alloc(0), _isDirectory = false, uncompressedData = null, _extra = Buffer.alloc(0), _extralocal = Buffer.alloc(0), _efs = true;
      const opts = options;
      const decoder = typeof opts.decoder === "object" ? opts.decoder : Utils.decoder;
      _efs = decoder.hasOwnProperty("efs") ? decoder.efs : false;
      function getCompressedDataFromZip() {
        if (!input || !(input instanceof Uint8Array)) {
          return Buffer.alloc(0);
        }
        _extralocal = _centralHeader.loadLocalHeaderFromBinary(input);
        return input.slice(_centralHeader.realDataOffset, _centralHeader.realDataOffset + _centralHeader.compressedSize);
      }
      function crc32OK(data) {
        if (!_centralHeader.flags_desc && !_centralHeader.localHeader.flags_desc) {
          if (Utils.crc32(data) !== _centralHeader.localHeader.crc) {
            return false;
          }
        } else {
          const descriptor = {};
          const dataEndOffset = _centralHeader.realDataOffset + _centralHeader.compressedSize;
          if (input.readUInt32LE(dataEndOffset) == Constants.LOCSIG || input.readUInt32LE(dataEndOffset) == Constants.CENSIG) {
            throw Utils.Errors.DESCRIPTOR_NOT_EXIST();
          }
          if (input.readUInt32LE(dataEndOffset) == Constants.EXTSIG) {
            descriptor.crc = input.readUInt32LE(dataEndOffset + Constants.EXTCRC);
            descriptor.compressedSize = input.readUInt32LE(dataEndOffset + Constants.EXTSIZ);
            descriptor.size = input.readUInt32LE(dataEndOffset + Constants.EXTLEN);
          } else if (input.readUInt16LE(dataEndOffset + 12) === 19280) {
            descriptor.crc = input.readUInt32LE(dataEndOffset + Constants.EXTCRC - 4);
            descriptor.compressedSize = input.readUInt32LE(dataEndOffset + Constants.EXTSIZ - 4);
            descriptor.size = input.readUInt32LE(dataEndOffset + Constants.EXTLEN - 4);
          } else {
            throw Utils.Errors.DESCRIPTOR_UNKNOWN();
          }
          if (descriptor.compressedSize !== _centralHeader.compressedSize || descriptor.size !== _centralHeader.size || descriptor.crc !== _centralHeader.crc) {
            throw Utils.Errors.DESCRIPTOR_FAULTY();
          }
          if (Utils.crc32(data) !== descriptor.crc) {
            return false;
          }
        }
        return true;
      }
      function decompress(async, callback, pass) {
        if (typeof callback === "undefined" && typeof async === "string") {
          pass = async;
          async = void 0;
        }
        if (_isDirectory) {
          if (async && callback) {
            callback(Buffer.alloc(0), Utils.Errors.DIRECTORY_CONTENT_ERROR());
          }
          return Buffer.alloc(0);
        }
        var compressedData = getCompressedDataFromZip();
        if (compressedData.length === 0) {
          if (async && callback) callback(compressedData);
          return compressedData;
        }
        if (_centralHeader.encrypted) {
          if ("string" !== typeof pass && !Buffer.isBuffer(pass)) {
            throw Utils.Errors.INVALID_PASS_PARAM();
          }
          compressedData = Methods.ZipCrypto.decrypt(compressedData, _centralHeader, pass);
        }
        var data = Buffer.alloc(_centralHeader.size);
        switch (_centralHeader.method) {
          case Utils.Constants.STORED:
            compressedData.copy(data);
            if (!crc32OK(data)) {
              if (async && callback) callback(data, Utils.Errors.BAD_CRC());
              throw Utils.Errors.BAD_CRC();
            } else {
              if (async && callback) callback(data);
              return data;
            }
          case Utils.Constants.DEFLATED:
            var inflater = new Methods.Inflater(compressedData, _centralHeader.size);
            if (!async) {
              const result = inflater.inflate(data);
              result.copy(data, 0);
              if (!crc32OK(data)) {
                throw Utils.Errors.BAD_CRC(`"${decoder.decode(_entryName)}"`);
              }
              return data;
            } else {
              inflater.inflateAsync(function(result) {
                result.copy(result, 0);
                if (callback) {
                  if (!crc32OK(result)) {
                    callback(result, Utils.Errors.BAD_CRC());
                  } else {
                    callback(result);
                  }
                }
              });
            }
            break;
          default:
            if (async && callback) callback(Buffer.alloc(0), Utils.Errors.UNKNOWN_METHOD());
            throw Utils.Errors.UNKNOWN_METHOD();
        }
      }
      function compress(async, callback) {
        if ((!uncompressedData || !uncompressedData.length) && Buffer.isBuffer(input)) {
          if (async && callback) callback(getCompressedDataFromZip());
          return getCompressedDataFromZip();
        }
        if (uncompressedData.length && !_isDirectory) {
          var compressedData;
          switch (_centralHeader.method) {
            case Utils.Constants.STORED:
              _centralHeader.compressedSize = _centralHeader.size;
              compressedData = Buffer.alloc(uncompressedData.length);
              uncompressedData.copy(compressedData);
              if (async && callback) callback(compressedData);
              return compressedData;
            default:
            case Utils.Constants.DEFLATED:
              var deflater = new Methods.Deflater(uncompressedData);
              if (!async) {
                var deflated = deflater.deflate();
                _centralHeader.compressedSize = deflated.length;
                return deflated;
              } else {
                deflater.deflateAsync(function(data) {
                  compressedData = Buffer.alloc(data.length);
                  _centralHeader.compressedSize = data.length;
                  data.copy(compressedData);
                  callback && callback(compressedData);
                });
              }
              deflater = null;
              break;
          }
        } else if (async && callback) {
          callback(Buffer.alloc(0));
        } else {
          return Buffer.alloc(0);
        }
      }
      function readUInt64LE(buffer, offset) {
        return Utils.readBigUInt64LE(buffer, offset);
      }
      function parseExtra(data) {
        try {
          var offset = 0;
          var signature, size, part;
          while (offset + 4 < data.length) {
            signature = data.readUInt16LE(offset);
            offset += 2;
            size = data.readUInt16LE(offset);
            offset += 2;
            part = data.slice(offset, offset + size);
            offset += size;
            if (Constants.ID_ZIP64 === signature) {
              parseZip64ExtendedInformation(part);
            }
          }
        } catch (error) {
          throw Utils.Errors.EXTRA_FIELD_PARSE_ERROR();
        }
      }
      function parseZip64ExtendedInformation(data) {
        var size, compressedSize, offset, diskNumStart;
        if (data.length >= Constants.EF_ZIP64_SCOMP) {
          size = readUInt64LE(data, Constants.EF_ZIP64_SUNCOMP);
          if (_centralHeader.size === Constants.EF_ZIP64_OR_32) {
            _centralHeader.size = size;
          }
        }
        if (data.length >= Constants.EF_ZIP64_RHO) {
          compressedSize = readUInt64LE(data, Constants.EF_ZIP64_SCOMP);
          if (_centralHeader.compressedSize === Constants.EF_ZIP64_OR_32) {
            _centralHeader.compressedSize = compressedSize;
          }
        }
        if (data.length >= Constants.EF_ZIP64_DSN) {
          offset = readUInt64LE(data, Constants.EF_ZIP64_RHO);
          if (_centralHeader.offset === Constants.EF_ZIP64_OR_32) {
            _centralHeader.offset = offset;
          }
        }
        if (data.length >= Constants.EF_ZIP64_DSN + 4) {
          diskNumStart = data.readUInt32LE(Constants.EF_ZIP64_DSN);
          if (_centralHeader.diskNumStart === Constants.EF_ZIP64_OR_16) {
            _centralHeader.diskNumStart = diskNumStart;
          }
        }
      }
      return {
        get entryName() {
          return decoder.decode(_entryName);
        },
        get rawEntryName() {
          return _entryName;
        },
        set entryName(val) {
          _entryName = Utils.toBuffer(val, decoder.encode);
          var lastChar = _entryName[_entryName.length - 1];
          _isDirectory = lastChar === 47 || lastChar === 92;
          _centralHeader.fileNameLength = _entryName.length;
        },
        get efs() {
          if (typeof _efs === "function") {
            return _efs(this.entryName);
          } else {
            return _efs;
          }
        },
        get extra() {
          return _extra;
        },
        set extra(val) {
          _extra = val;
          _centralHeader.extraLength = val.length;
          parseExtra(val);
        },
        get comment() {
          return decoder.decode(_comment);
        },
        set comment(val) {
          _comment = Utils.toBuffer(val, decoder.encode);
          _centralHeader.commentLength = _comment.length;
          if (_comment.length > 65535) throw Utils.Errors.COMMENT_TOO_LONG();
        },
        get name() {
          var n = decoder.decode(_entryName);
          return _isDirectory ? n.substr(n.length - 1).split("/").pop() : n.split("/").pop();
        },
        get isDirectory() {
          return _isDirectory;
        },
        getCompressedData: function() {
          return compress(false, null);
        },
        getCompressedDataAsync: function(callback) {
          compress(true, callback);
        },
        setData: function(value) {
          uncompressedData = Utils.toBuffer(value, Utils.decoder.encode);
          if (!_isDirectory && uncompressedData.length) {
            _centralHeader.size = uncompressedData.length;
            _centralHeader.method = Utils.Constants.DEFLATED;
            _centralHeader.crc = Utils.crc32(value);
            _centralHeader.changed = true;
          } else {
            _centralHeader.method = Utils.Constants.STORED;
          }
        },
        getData: function(pass) {
          if (_centralHeader.changed) {
            return uncompressedData;
          } else {
            return decompress(false, null, pass);
          }
        },
        getDataAsync: function(callback, pass) {
          if (_centralHeader.changed) {
            callback(uncompressedData);
          } else {
            decompress(true, callback, pass);
          }
        },
        set attr(attr) {
          _centralHeader.attr = attr;
        },
        get attr() {
          return _centralHeader.attr;
        },
        set header(data) {
          _centralHeader.loadFromBinary(data);
        },
        get header() {
          return _centralHeader;
        },
        packCentralHeader: function() {
          _centralHeader.flags_efs = this.efs;
          _centralHeader.extraLength = _extra.length;
          var header = _centralHeader.centralHeaderToBinary();
          var addpos = Utils.Constants.CENHDR;
          _entryName.copy(header, addpos);
          addpos += _entryName.length;
          _extra.copy(header, addpos);
          addpos += _centralHeader.extraLength;
          _comment.copy(header, addpos);
          return header;
        },
        packLocalHeader: function() {
          let addpos = 0;
          _centralHeader.flags_efs = this.efs;
          _centralHeader.extraLocalLength = _extralocal.length;
          const localHeaderBuf = _centralHeader.localHeaderToBinary();
          const localHeader = Buffer.alloc(localHeaderBuf.length + _entryName.length + _centralHeader.extraLocalLength);
          localHeaderBuf.copy(localHeader, addpos);
          addpos += localHeaderBuf.length;
          _entryName.copy(localHeader, addpos);
          addpos += _entryName.length;
          _extralocal.copy(localHeader, addpos);
          addpos += _extralocal.length;
          return localHeader;
        },
        toJSON: function() {
          const bytes = function(nr) {
            return "<" + (nr && nr.length + " bytes buffer" || "null") + ">";
          };
          return {
            entryName: this.entryName,
            name: this.name,
            comment: this.comment,
            isDirectory: this.isDirectory,
            header: _centralHeader.toJSON(),
            compressedData: bytes(input),
            data: bytes(uncompressedData)
          };
        },
        toString: function() {
          return JSON.stringify(this.toJSON(), null, "	");
        }
      };
    };
  }
});

// node_modules/adm-zip/zipFile.js
var require_zipFile = __commonJS({
  "node_modules/adm-zip/zipFile.js"(exports2, module2) {
    var ZipEntry = require_zipEntry();
    var Headers = require_headers();
    var Utils = require_util();
    module2.exports = function(inBuffer, options) {
      var entryList = [], entryTable = {}, _comment = Buffer.alloc(0), mainHeader = new Headers.MainHeader(), loadedEntries = false;
      var password = null;
      const temporary = /* @__PURE__ */ new Set();
      const opts = options;
      const { noSort, decoder } = opts;
      if (inBuffer) {
        readMainHeader(opts.readEntries);
      } else {
        loadedEntries = true;
      }
      function makeTemporaryFolders() {
        const foldersList = /* @__PURE__ */ new Set();
        for (const elem of Object.keys(entryTable)) {
          const elements = elem.split("/");
          elements.pop();
          if (!elements.length) continue;
          for (let i = 0; i < elements.length; i++) {
            const sub = elements.slice(0, i + 1).join("/") + "/";
            foldersList.add(sub);
          }
        }
        for (const elem of foldersList) {
          if (!(elem in entryTable)) {
            const tempfolder = new ZipEntry(opts);
            tempfolder.entryName = elem;
            tempfolder.attr = 16;
            tempfolder.temporary = true;
            entryList.push(tempfolder);
            entryTable[tempfolder.entryName] = tempfolder;
            temporary.add(tempfolder);
          }
        }
      }
      function readEntries() {
        loadedEntries = true;
        entryTable = {};
        if (mainHeader.diskEntries > (inBuffer.length - mainHeader.offset) / Utils.Constants.CENHDR) {
          throw Utils.Errors.DISK_ENTRY_TOO_LARGE();
        }
        entryList = new Array(mainHeader.diskEntries);
        var index = mainHeader.offset;
        for (var i = 0; i < entryList.length; i++) {
          var tmp = index, entry = new ZipEntry(opts, inBuffer);
          entry.header = inBuffer.slice(tmp, tmp += Utils.Constants.CENHDR);
          entry.entryName = inBuffer.slice(tmp, tmp += entry.header.fileNameLength);
          if (entry.header.extraLength) {
            entry.extra = inBuffer.slice(tmp, tmp += entry.header.extraLength);
          }
          if (entry.header.commentLength) entry.comment = inBuffer.slice(tmp, tmp + entry.header.commentLength);
          index += entry.header.centralHeaderSize;
          entryList[i] = entry;
          entryTable[entry.entryName] = entry;
        }
        temporary.clear();
        makeTemporaryFolders();
      }
      function readMainHeader(readNow) {
        var i = inBuffer.length - Utils.Constants.ENDHDR, max = Math.max(0, i - 65535), n = max, endStart = inBuffer.length, endOffset = -1, commentEnd = 0;
        const trailingSpace = typeof opts.trailingSpace === "boolean" ? opts.trailingSpace : false;
        if (trailingSpace) max = 0;
        for (i; i >= n; i--) {
          if (inBuffer[i] !== 80) continue;
          if (inBuffer.readUInt32LE(i) === Utils.Constants.ENDSIG) {
            endOffset = i;
            commentEnd = i;
            endStart = i + Utils.Constants.ENDHDR;
            n = i - Utils.Constants.END64HDR;
            continue;
          }
          if (inBuffer.readUInt32LE(i) === Utils.Constants.END64SIG) {
            n = max;
            continue;
          }
          if (inBuffer.readUInt32LE(i) === Utils.Constants.ZIP64SIG) {
            endOffset = i;
            endStart = i + Utils.readBigUInt64LE(inBuffer, i + Utils.Constants.ZIP64SIZE) + Utils.Constants.ZIP64LEAD;
            break;
          }
        }
        if (endOffset == -1) throw Utils.Errors.INVALID_FORMAT();
        mainHeader.loadFromBinary(inBuffer.slice(endOffset, endStart));
        if (mainHeader.commentLength) {
          _comment = inBuffer.slice(commentEnd + Utils.Constants.ENDHDR);
        }
        if (readNow) readEntries();
      }
      function sortEntries() {
        if (entryList.length > 1 && !noSort) {
          entryList.sort((a, b) => a.entryName.toLowerCase().localeCompare(b.entryName.toLowerCase()));
        }
      }
      return {
        /**
         * Returns an array of ZipEntry objects existent in the current opened archive
         * @return Array
         */
        get entries() {
          if (!loadedEntries) {
            readEntries();
          }
          return entryList.filter((e) => !temporary.has(e));
        },
        /**
         * Archive comment
         * @return {String}
         */
        get comment() {
          return decoder.decode(_comment);
        },
        set comment(val) {
          _comment = Utils.toBuffer(val, decoder.encode);
          mainHeader.commentLength = _comment.length;
        },
        getEntryCount: function() {
          if (!loadedEntries) {
            return mainHeader.diskEntries;
          }
          return entryList.length;
        },
        forEach: function(callback) {
          this.entries.forEach(callback);
        },
        /**
         * Returns a reference to the entry with the given name or null if entry is inexistent
         *
         * @param entryName
         * @return ZipEntry
         */
        getEntry: function(entryName) {
          if (!loadedEntries) {
            readEntries();
          }
          return entryTable[entryName] || null;
        },
        /**
         * Adds the given entry to the entry list
         *
         * @param entry
         */
        setEntry: function(entry) {
          if (!loadedEntries) {
            readEntries();
          }
          entryList.push(entry);
          entryTable[entry.entryName] = entry;
          mainHeader.totalEntries = entryList.length;
        },
        /**
         * Removes the file with the given name from the entry list.
         *
         * If the entry is a directory, then all nested files and directories will be removed
         * @param entryName
         * @returns {void}
         */
        deleteFile: function(entryName, withsubfolders = true) {
          if (!loadedEntries) {
            readEntries();
          }
          const entry = entryTable[entryName];
          const list = this.getEntryChildren(entry, withsubfolders).map((child) => child.entryName);
          list.forEach(this.deleteEntry);
        },
        /**
         * Removes the entry with the given name from the entry list.
         *
         * @param {string} entryName
         * @returns {void}
         */
        deleteEntry: function(entryName) {
          if (!loadedEntries) {
            readEntries();
          }
          const entry = entryTable[entryName];
          const index = entryList.indexOf(entry);
          if (index >= 0) {
            entryList.splice(index, 1);
            delete entryTable[entryName];
            mainHeader.totalEntries = entryList.length;
          }
        },
        /**
         *  Iterates and returns all nested files and directories of the given entry
         *
         * @param entry
         * @return Array
         */
        getEntryChildren: function(entry, subfolders = true) {
          if (!loadedEntries) {
            readEntries();
          }
          if (typeof entry === "object") {
            if (entry.isDirectory && subfolders) {
              const list = [];
              const name = entry.entryName;
              for (const zipEntry of entryList) {
                if (zipEntry.entryName.startsWith(name)) {
                  list.push(zipEntry);
                }
              }
              return list;
            } else {
              return [entry];
            }
          }
          return [];
        },
        /**
         *  How many child elements entry has
         *
         * @param {ZipEntry} entry
         * @return {integer}
         */
        getChildCount: function(entry) {
          if (entry && entry.isDirectory) {
            const list = this.getEntryChildren(entry);
            return list.includes(entry) ? list.length - 1 : list.length;
          }
          return 0;
        },
        /**
         * Returns the zip file
         *
         * @return Buffer
         */
        compressToBuffer: function() {
          if (!loadedEntries) {
            readEntries();
          }
          sortEntries();
          const dataBlock = [];
          const headerBlocks = [];
          let totalSize = 0;
          let dindex = 0;
          mainHeader.size = 0;
          mainHeader.offset = 0;
          let totalEntries = 0;
          for (const entry of this.entries) {
            const compressedData = entry.getCompressedData();
            entry.header.offset = dindex;
            const localHeader = entry.packLocalHeader();
            const dataLength = localHeader.length + compressedData.length;
            dindex += dataLength;
            dataBlock.push(localHeader);
            dataBlock.push(compressedData);
            const centralHeader = entry.packCentralHeader();
            headerBlocks.push(centralHeader);
            mainHeader.size += centralHeader.length;
            totalSize += dataLength + centralHeader.length;
            totalEntries++;
          }
          totalSize += mainHeader.mainHeaderSize;
          mainHeader.offset = dindex;
          mainHeader.totalEntries = totalEntries;
          dindex = 0;
          const outBuffer = Buffer.alloc(totalSize);
          for (const content of dataBlock) {
            content.copy(outBuffer, dindex);
            dindex += content.length;
          }
          for (const content of headerBlocks) {
            content.copy(outBuffer, dindex);
            dindex += content.length;
          }
          const mh = mainHeader.toBinary();
          if (_comment) {
            _comment.copy(mh, Utils.Constants.ENDHDR);
          }
          mh.copy(outBuffer, dindex);
          inBuffer = outBuffer;
          loadedEntries = false;
          return outBuffer;
        },
        toAsyncBuffer: function(onSuccess, onFail, onItemStart, onItemEnd) {
          try {
            if (!loadedEntries) {
              readEntries();
            }
            sortEntries();
            const dataBlock = [];
            const centralHeaders = [];
            let totalSize = 0;
            let dindex = 0;
            let totalEntries = 0;
            mainHeader.size = 0;
            mainHeader.offset = 0;
            const compress2Buffer = function(entryLists) {
              if (entryLists.length > 0) {
                const entry = entryLists.shift();
                const name = entry.entryName + entry.extra.toString();
                if (onItemStart) onItemStart(name);
                entry.getCompressedDataAsync(function(compressedData) {
                  if (onItemEnd) onItemEnd(name);
                  entry.header.offset = dindex;
                  const localHeader = entry.packLocalHeader();
                  const dataLength = localHeader.length + compressedData.length;
                  dindex += dataLength;
                  dataBlock.push(localHeader);
                  dataBlock.push(compressedData);
                  const centalHeader = entry.packCentralHeader();
                  centralHeaders.push(centalHeader);
                  mainHeader.size += centalHeader.length;
                  totalSize += dataLength + centalHeader.length;
                  totalEntries++;
                  compress2Buffer(entryLists);
                });
              } else {
                totalSize += mainHeader.mainHeaderSize;
                mainHeader.offset = dindex;
                mainHeader.totalEntries = totalEntries;
                dindex = 0;
                const outBuffer = Buffer.alloc(totalSize);
                dataBlock.forEach(function(content) {
                  content.copy(outBuffer, dindex);
                  dindex += content.length;
                });
                centralHeaders.forEach(function(content) {
                  content.copy(outBuffer, dindex);
                  dindex += content.length;
                });
                const mh = mainHeader.toBinary();
                if (_comment) {
                  _comment.copy(mh, Utils.Constants.ENDHDR);
                }
                mh.copy(outBuffer, dindex);
                inBuffer = outBuffer;
                loadedEntries = false;
                onSuccess(outBuffer);
              }
            };
            compress2Buffer(Array.from(this.entries));
          } catch (e) {
            onFail(e);
          }
        }
      };
    };
  }
});

// node_modules/adm-zip/adm-zip.js
var require_adm_zip = __commonJS({
  "node_modules/adm-zip/adm-zip.js"(exports2, module2) {
    var Utils = require_util();
    var pth = require("path");
    var ZipEntry = require_zipEntry();
    var ZipFile = require_zipFile();
    var get_Bool = (...val) => Utils.findLast(val, (c) => typeof c === "boolean");
    var get_Str = (...val) => Utils.findLast(val, (c) => typeof c === "string");
    var get_Fun = (...val) => Utils.findLast(val, (c) => typeof c === "function");
    var defaultOptions = {
      // option "noSort" : if true it disables files sorting
      noSort: false,
      // read entries during load (initial loading may be slower)
      readEntries: false,
      // default method is none
      method: Utils.Constants.NONE,
      // file system
      fs: null
    };
    module2.exports = function(input, options) {
      let inBuffer = null;
      const opts = Object.assign(/* @__PURE__ */ Object.create(null), defaultOptions);
      if (input && "object" === typeof input) {
        if (!(input instanceof Uint8Array)) {
          Object.assign(opts, input);
          input = opts.input ? opts.input : void 0;
          if (opts.input) delete opts.input;
        }
        if (Buffer.isBuffer(input)) {
          inBuffer = input;
          opts.method = Utils.Constants.BUFFER;
          input = void 0;
        }
      }
      Object.assign(opts, options);
      const filetools = new Utils(opts);
      if (typeof opts.decoder !== "object" || typeof opts.decoder.encode !== "function" || typeof opts.decoder.decode !== "function") {
        opts.decoder = Utils.decoder;
      }
      if (input && "string" === typeof input) {
        if (filetools.fs.existsSync(input)) {
          opts.method = Utils.Constants.FILE;
          opts.filename = input;
          inBuffer = filetools.fs.readFileSync(input);
        } else {
          throw Utils.Errors.INVALID_FILENAME();
        }
      }
      const _zip = new ZipFile(inBuffer, opts);
      const { canonical, sanitize, zipnamefix } = Utils;
      function getEntry(entry) {
        if (entry && _zip) {
          var item;
          if (typeof entry === "string") item = _zip.getEntry(pth.posix.normalize(entry));
          if (typeof entry === "object" && typeof entry.entryName !== "undefined" && typeof entry.header !== "undefined") item = _zip.getEntry(entry.entryName);
          if (item) {
            return item;
          }
        }
        return null;
      }
      function fixPath(zipPath) {
        const { join: join2, normalize, sep: sep2 } = pth.posix;
        return join2(pth.isAbsolute(zipPath) ? "/" : ".", normalize(sep2 + zipPath.split("\\").join(sep2) + sep2));
      }
      function filenameFilter(filterfn) {
        if (filterfn instanceof RegExp) {
          return /* @__PURE__ */ (function(rx) {
            return function(filename) {
              return rx.test(filename);
            };
          })(filterfn);
        } else if ("function" !== typeof filterfn) {
          return () => true;
        }
        return filterfn;
      }
      const relativePath = (local, entry) => {
        let lastChar = entry.slice(-1);
        lastChar = lastChar === filetools.sep ? filetools.sep : "";
        return pth.relative(local, entry) + lastChar;
      };
      return {
        /**
         * Extracts the given entry from the archive and returns the content as a Buffer object
         * @param {ZipEntry|string} entry ZipEntry object or String with the full path of the entry
         * @param {Buffer|string} [pass] - password
         * @return Buffer or Null in case of error
         */
        readFile: function(entry, pass) {
          var item = getEntry(entry);
          return item && item.getData(pass) || null;
        },
        /**
         * Returns how many child elements has on entry (directories) on files it is always 0
         * @param {ZipEntry|string} entry ZipEntry object or String with the full path of the entry
         * @returns {integer}
         */
        childCount: function(entry) {
          const item = getEntry(entry);
          if (item) {
            return _zip.getChildCount(item);
          }
        },
        /**
         * Asynchronous readFile
         * @param {ZipEntry|string} entry ZipEntry object or String with the full path of the entry
         * @param {callback} callback
         *
         * @return Buffer or Null in case of error
         */
        readFileAsync: function(entry, callback) {
          var item = getEntry(entry);
          if (item) {
            item.getDataAsync(callback);
          } else {
            callback(null, "getEntry failed for:" + entry);
          }
        },
        /**
         * Extracts the given entry from the archive and returns the content as plain text in the given encoding
         * @param {ZipEntry|string} entry - ZipEntry object or String with the full path of the entry
         * @param {string} encoding - Optional. If no encoding is specified utf8 is used
         *
         * @return String
         */
        readAsText: function(entry, encoding) {
          var item = getEntry(entry);
          if (item) {
            var data = item.getData();
            if (data && data.length) {
              return data.toString(encoding || "utf8");
            }
          }
          return "";
        },
        /**
         * Asynchronous readAsText
         * @param {ZipEntry|string} entry ZipEntry object or String with the full path of the entry
         * @param {callback} callback
         * @param {string} [encoding] - Optional. If no encoding is specified utf8 is used
         *
         * @return String
         */
        readAsTextAsync: function(entry, callback, encoding) {
          var item = getEntry(entry);
          if (item) {
            item.getDataAsync(function(data, err) {
              if (err) {
                callback(data, err);
                return;
              }
              if (data && data.length) {
                callback(data.toString(encoding || "utf8"));
              } else {
                callback("");
              }
            });
          } else {
            callback("");
          }
        },
        /**
         * Remove the entry from the file or the entry and all it's nested directories and files if the given entry is a directory
         *
         * @param {ZipEntry|string} entry
         * @returns {void}
         */
        deleteFile: function(entry, withsubfolders = true) {
          var item = getEntry(entry);
          if (item) {
            _zip.deleteFile(item.entryName, withsubfolders);
          }
        },
        /**
         * Remove the entry from the file or directory without affecting any nested entries
         *
         * @param {ZipEntry|string} entry
         * @returns {void}
         */
        deleteEntry: function(entry) {
          var item = getEntry(entry);
          if (item) {
            _zip.deleteEntry(item.entryName);
          }
        },
        /**
         * Adds a comment to the zip. The zip must be rewritten after adding the comment.
         *
         * @param {string} comment
         */
        addZipComment: function(comment) {
          _zip.comment = comment;
        },
        /**
         * Returns the zip comment
         *
         * @return String
         */
        getZipComment: function() {
          return _zip.comment || "";
        },
        /**
         * Adds a comment to a specified zipEntry. The zip must be rewritten after adding the comment
         * The comment cannot exceed 65535 characters in length
         *
         * @param {ZipEntry} entry
         * @param {string} comment
         */
        addZipEntryComment: function(entry, comment) {
          var item = getEntry(entry);
          if (item) {
            item.comment = comment;
          }
        },
        /**
         * Returns the comment of the specified entry
         *
         * @param {ZipEntry} entry
         * @return String
         */
        getZipEntryComment: function(entry) {
          var item = getEntry(entry);
          if (item) {
            return item.comment || "";
          }
          return "";
        },
        /**
         * Updates the content of an existing entry inside the archive. The zip must be rewritten after updating the content
         *
         * @param {ZipEntry} entry
         * @param {Buffer} content
         */
        updateFile: function(entry, content) {
          var item = getEntry(entry);
          if (item) {
            item.setData(content);
          }
        },
        /**
         * Adds a file from the disk to the archive
         *
         * @param {string} localPath File to add to zip
         * @param {string} [zipPath] Optional path inside the zip
         * @param {string} [zipName] Optional name for the file
         * @param {string} [comment] Optional file comment
         */
        addLocalFile: function(localPath2, zipPath, zipName, comment) {
          if (filetools.fs.existsSync(localPath2)) {
            zipPath = zipPath ? fixPath(zipPath) : "";
            const p = pth.win32.basename(pth.win32.normalize(localPath2));
            zipPath += zipName ? zipName : p;
            const _attr = filetools.fs.statSync(localPath2);
            const data = _attr.isFile() ? filetools.fs.readFileSync(localPath2) : Buffer.alloc(0);
            if (_attr.isDirectory()) zipPath += filetools.sep;
            this.addFile(zipPath, data, comment, _attr);
          } else {
            throw Utils.Errors.FILE_NOT_FOUND(localPath2);
          }
        },
        /**
         * Callback for showing if everything was done.
         *
         * @callback doneCallback
         * @param {Error} err - Error object
         * @param {boolean} done - was request fully completed
         */
        /**
         * Adds a file from the disk to the archive
         *
         * @param {(object|string)} options - options object, if it is string it us used as localPath.
         * @param {string} options.localPath - Local path to the file.
         * @param {string} [options.comment] - Optional file comment.
         * @param {string} [options.zipPath] - Optional path inside the zip
         * @param {string} [options.zipName] - Optional name for the file
         * @param {doneCallback} callback - The callback that handles the response.
         */
        addLocalFileAsync: function(options2, callback) {
          options2 = typeof options2 === "object" ? options2 : { localPath: options2 };
          const localPath2 = pth.resolve(options2.localPath);
          const { comment } = options2;
          let { zipPath, zipName } = options2;
          const self = this;
          filetools.fs.stat(localPath2, function(err, stats) {
            if (err) return callback(err, false);
            zipPath = zipPath ? fixPath(zipPath) : "";
            const p = pth.win32.basename(pth.win32.normalize(localPath2));
            zipPath += zipName ? zipName : p;
            if (stats.isFile()) {
              filetools.fs.readFile(localPath2, function(err2, data) {
                if (err2) return callback(err2, false);
                self.addFile(zipPath, data, comment, stats);
                return setImmediate(callback, void 0, true);
              });
            } else if (stats.isDirectory()) {
              zipPath += filetools.sep;
              self.addFile(zipPath, Buffer.alloc(0), comment, stats);
              return setImmediate(callback, void 0, true);
            }
          });
        },
        /**
         * Adds a local directory and all its nested files and directories to the archive
         *
         * @param {string} localPath - local path to the folder
         * @param {string} [zipPath] - optional path inside zip
         * @param {(RegExp|function)} [filter] - optional RegExp or Function if files match will be included.
         */
        addLocalFolder: function(localPath2, zipPath, filter) {
          filter = filenameFilter(filter);
          zipPath = zipPath ? fixPath(zipPath) : "";
          localPath2 = pth.normalize(localPath2);
          if (filetools.fs.existsSync(localPath2)) {
            const items = filetools.findFiles(localPath2);
            const self = this;
            if (items.length) {
              for (const filepath of items) {
                const p = pth.join(zipPath, relativePath(localPath2, filepath));
                if (filter(p)) {
                  self.addLocalFile(filepath, pth.dirname(p));
                }
              }
            }
          } else {
            throw Utils.Errors.FILE_NOT_FOUND(localPath2);
          }
        },
        /**
         * Asynchronous addLocalFolder
         * @param {string} localPath
         * @param {callback} callback
         * @param {string} [zipPath] optional path inside zip
         * @param {RegExp|function} [filter] optional RegExp or Function if files match will
         *               be included.
         */
        addLocalFolderAsync: function(localPath2, callback, zipPath, filter) {
          filter = filenameFilter(filter);
          zipPath = zipPath ? fixPath(zipPath) : "";
          localPath2 = pth.normalize(localPath2);
          var self = this;
          filetools.fs.open(localPath2, "r", function(err) {
            if (err && err.code === "ENOENT") {
              callback(void 0, Utils.Errors.FILE_NOT_FOUND(localPath2));
            } else if (err) {
              callback(void 0, err);
            } else {
              var items = filetools.findFiles(localPath2);
              var i = -1;
              var next = function() {
                i += 1;
                if (i < items.length) {
                  var filepath = items[i];
                  var p = relativePath(localPath2, filepath).split("\\").join("/");
                  p = p.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\x20-\x7E]/g, "");
                  if (filter(p)) {
                    filetools.fs.stat(filepath, function(er0, stats) {
                      if (er0) callback(void 0, er0);
                      if (stats.isFile()) {
                        filetools.fs.readFile(filepath, function(er1, data) {
                          if (er1) {
                            callback(void 0, er1);
                          } else {
                            self.addFile(zipPath + p, data, "", stats);
                            next();
                          }
                        });
                      } else {
                        self.addFile(zipPath + p + "/", Buffer.alloc(0), "", stats);
                        next();
                      }
                    });
                  } else {
                    process.nextTick(() => {
                      next();
                    });
                  }
                } else {
                  callback(true, void 0);
                }
              };
              next();
            }
          });
        },
        /**
         * Adds a local directory and all its nested files and directories to the archive
         *
         * @param {object | string} options - options object, if it is string it us used as localPath.
         * @param {string} options.localPath - Local path to the folder.
         * @param {string} [options.zipPath] - optional path inside zip.
         * @param {RegExp|function} [options.filter] - optional RegExp or Function if files match will be included.
         * @param {function|string} [options.namefix] - optional function to help fix filename
         * @param {doneCallback} callback - The callback that handles the response.
         *
         */
        addLocalFolderAsync2: function(options2, callback) {
          const self = this;
          options2 = typeof options2 === "object" ? options2 : { localPath: options2 };
          localPath = pth.resolve(fixPath(options2.localPath));
          let { zipPath, filter, namefix } = options2;
          if (filter instanceof RegExp) {
            filter = /* @__PURE__ */ (function(rx) {
              return function(filename) {
                return rx.test(filename);
              };
            })(filter);
          } else if ("function" !== typeof filter) {
            filter = function() {
              return true;
            };
          }
          zipPath = zipPath ? fixPath(zipPath) : "";
          if (namefix == "latin1") {
            namefix = (str) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\x20-\x7E]/g, "");
          }
          if (typeof namefix !== "function") namefix = (str) => str;
          const relPathFix = (entry) => pth.join(zipPath, namefix(relativePath(localPath, entry)));
          const fileNameFix = (entry) => pth.win32.basename(pth.win32.normalize(namefix(entry)));
          filetools.fs.open(localPath, "r", function(err) {
            if (err && err.code === "ENOENT") {
              callback(void 0, Utils.Errors.FILE_NOT_FOUND(localPath));
            } else if (err) {
              callback(void 0, err);
            } else {
              filetools.findFilesAsync(localPath, function(err2, fileEntries) {
                if (err2) return callback(err2);
                fileEntries = fileEntries.filter((dir) => filter(relPathFix(dir)));
                if (!fileEntries.length) callback(void 0, false);
                setImmediate(
                  fileEntries.reverse().reduce(function(next, entry) {
                    return function(err3, done) {
                      if (err3 || done === false) return setImmediate(next, err3, false);
                      self.addLocalFileAsync(
                        {
                          localPath: entry,
                          zipPath: pth.dirname(relPathFix(entry)),
                          zipName: fileNameFix(entry)
                        },
                        next
                      );
                    };
                  }, callback)
                );
              });
            }
          });
        },
        /**
         * Adds a local directory and all its nested files and directories to the archive
         *
         * @param {string} localPath - path where files will be extracted
         * @param {object} props - optional properties
         * @param {string} [props.zipPath] - optional path inside zip
         * @param {RegExp|function} [props.filter] - optional RegExp or Function if files match will be included.
         * @param {function|string} [props.namefix] - optional function to help fix filename
         */
        addLocalFolderPromise: function(localPath2, props) {
          return new Promise((resolve2, reject) => {
            this.addLocalFolderAsync2(Object.assign({ localPath: localPath2 }, props), (err, done) => {
              if (err) reject(err);
              if (done) resolve2(this);
            });
          });
        },
        /**
         * Allows you to create a entry (file or directory) in the zip file.
         * If you want to create a directory the entryName must end in / and a null buffer should be provided.
         * Comment and attributes are optional
         *
         * @param {string} entryName
         * @param {Buffer | string} content - file content as buffer or utf8 coded string
         * @param {string} [comment] - file comment
         * @param {number | object} [attr] - number as unix file permissions, object as filesystem Stats object
         */
        addFile: function(entryName, content, comment, attr) {
          entryName = zipnamefix(entryName);
          let entry = getEntry(entryName);
          const update = entry != null;
          if (!update) {
            entry = new ZipEntry(opts);
            entry.entryName = entryName;
          }
          entry.comment = comment || "";
          const isStat = "object" === typeof attr && attr instanceof filetools.fs.Stats;
          if (isStat) {
            entry.header.time = attr.mtime;
          }
          var fileattr = entry.isDirectory ? 16 : 0;
          let unix = entry.isDirectory ? 16384 : 32768;
          if (isStat) {
            unix |= 4095 & attr.mode;
          } else if ("number" === typeof attr) {
            unix |= 4095 & attr;
          } else {
            unix |= entry.isDirectory ? 493 : 420;
          }
          fileattr = (fileattr | unix << 16) >>> 0;
          entry.attr = fileattr;
          entry.setData(content);
          if (!update) _zip.setEntry(entry);
          return entry;
        },
        /**
         * Returns an array of ZipEntry objects representing the files and folders inside the archive
         *
         * @param {string} [password]
         * @returns Array
         */
        getEntries: function(password) {
          _zip.password = password;
          return _zip ? _zip.entries : [];
        },
        /**
         * Returns a ZipEntry object representing the file or folder specified by ``name``.
         *
         * @param {string} name
         * @return ZipEntry
         */
        getEntry: function(name) {
          return getEntry(name);
        },
        getEntryCount: function() {
          return _zip.getEntryCount();
        },
        forEach: function(callback) {
          return _zip.forEach(callback);
        },
        /**
         * Extracts the given entry to the given targetPath
         * If the entry is a directory inside the archive, the entire directory and it's subdirectories will be extracted
         *
         * @param {string|ZipEntry} entry - ZipEntry object or String with the full path of the entry
         * @param {string} targetPath - Target folder where to write the file
         * @param {boolean} [maintainEntryPath=true] - If maintainEntryPath is true and the entry is inside a folder, the entry folder will be created in targetPath as well. Default is TRUE
         * @param {boolean} [overwrite=false] - If the file already exists at the target path, the file will be overwriten if this is true.
         * @param {boolean} [keepOriginalPermission=false] - The file will be set as the permission from the entry if this is true.
         * @param {string} [outFileName] - String If set will override the filename of the extracted file (Only works if the entry is a file)
         *
         * @return Boolean
         */
        extractEntryTo: function(entry, targetPath, maintainEntryPath, overwrite, keepOriginalPermission, outFileName) {
          overwrite = get_Bool(false, overwrite);
          keepOriginalPermission = get_Bool(false, keepOriginalPermission);
          maintainEntryPath = get_Bool(true, maintainEntryPath);
          outFileName = get_Str(keepOriginalPermission, outFileName);
          var item = getEntry(entry);
          if (!item) {
            throw Utils.Errors.NO_ENTRY();
          }
          var entryName = canonical(item.entryName);
          var target = sanitize(targetPath, outFileName && !item.isDirectory ? outFileName : maintainEntryPath ? entryName : pth.basename(entryName));
          if (item.isDirectory) {
            var children = _zip.getEntryChildren(item);
            children.forEach(function(child) {
              if (child.isDirectory) return;
              var content2 = child.getData();
              if (!content2) {
                throw Utils.Errors.CANT_EXTRACT_FILE();
              }
              var name = canonical(child.entryName);
              var childName = sanitize(targetPath, maintainEntryPath ? name : pth.basename(name));
              const fileAttr2 = keepOriginalPermission ? child.header.fileAttr : void 0;
              filetools.writeFileTo(childName, content2, overwrite, fileAttr2);
            });
            return true;
          }
          var content = item.getData(_zip.password);
          if (!content) throw Utils.Errors.CANT_EXTRACT_FILE();
          if (filetools.fs.existsSync(target) && !overwrite) {
            throw Utils.Errors.CANT_OVERRIDE();
          }
          const fileAttr = keepOriginalPermission ? entry.header.fileAttr : void 0;
          filetools.writeFileTo(target, content, overwrite, fileAttr);
          return true;
        },
        /**
         * Test the archive
         * @param {string} [pass]
         */
        test: function(pass) {
          if (!_zip) {
            return false;
          }
          for (var entry in _zip.entries) {
            try {
              if (entry.isDirectory) {
                continue;
              }
              var content = _zip.entries[entry].getData(pass);
              if (!content) {
                return false;
              }
            } catch (err) {
              return false;
            }
          }
          return true;
        },
        /**
         * Extracts the entire archive to the given location
         *
         * @param {string} targetPath Target location
         * @param {boolean} [overwrite=false] If the file already exists at the target path, the file will be overwriten if this is true.
         *                  Default is FALSE
         * @param {boolean} [keepOriginalPermission=false] The file will be set as the permission from the entry if this is true.
         *                  Default is FALSE
         * @param {string|Buffer} [pass] password
         */
        extractAllTo: function(targetPath, overwrite, keepOriginalPermission, pass) {
          keepOriginalPermission = get_Bool(false, keepOriginalPermission);
          pass = get_Str(keepOriginalPermission, pass);
          overwrite = get_Bool(false, overwrite);
          if (!_zip) throw Utils.Errors.NO_ZIP();
          _zip.entries.forEach(function(entry) {
            var entryName = sanitize(targetPath, canonical(entry.entryName));
            if (entry.isDirectory) {
              filetools.makeDir(entryName);
              return;
            }
            var content = entry.getData(pass);
            if (!content) {
              throw Utils.Errors.CANT_EXTRACT_FILE();
            }
            const fileAttr = keepOriginalPermission ? entry.header.fileAttr : void 0;
            filetools.writeFileTo(entryName, content, overwrite, fileAttr);
            try {
              filetools.fs.utimesSync(entryName, entry.header.time, entry.header.time);
            } catch (err) {
              throw Utils.Errors.CANT_EXTRACT_FILE();
            }
          });
        },
        /**
         * Asynchronous extractAllTo
         *
         * @param {string} targetPath Target location
         * @param {boolean} [overwrite=false] If the file already exists at the target path, the file will be overwriten if this is true.
         *                  Default is FALSE
         * @param {boolean} [keepOriginalPermission=false] The file will be set as the permission from the entry if this is true.
         *                  Default is FALSE
         * @param {function} callback The callback will be executed when all entries are extracted successfully or any error is thrown.
         */
        extractAllToAsync: function(targetPath, overwrite, keepOriginalPermission, callback) {
          callback = get_Fun(overwrite, keepOriginalPermission, callback);
          keepOriginalPermission = get_Bool(false, keepOriginalPermission);
          overwrite = get_Bool(false, overwrite);
          if (!callback) {
            return new Promise((resolve2, reject) => {
              this.extractAllToAsync(targetPath, overwrite, keepOriginalPermission, function(err) {
                if (err) {
                  reject(err);
                } else {
                  resolve2(this);
                }
              });
            });
          }
          if (!_zip) {
            callback(Utils.Errors.NO_ZIP());
            return;
          }
          targetPath = pth.resolve(targetPath);
          const getPath = (entry) => sanitize(targetPath, pth.normalize(canonical(entry.entryName)));
          const getError = (msg, file) => new Error(msg + ': "' + file + '"');
          const dirEntries = [];
          const fileEntries = [];
          _zip.entries.forEach((e) => {
            if (e.isDirectory) {
              dirEntries.push(e);
            } else {
              fileEntries.push(e);
            }
          });
          for (const entry of dirEntries) {
            const dirPath = getPath(entry);
            const dirAttr = keepOriginalPermission ? entry.header.fileAttr : void 0;
            try {
              filetools.makeDir(dirPath);
              if (dirAttr) filetools.fs.chmodSync(dirPath, dirAttr);
              filetools.fs.utimesSync(dirPath, entry.header.time, entry.header.time);
            } catch (er) {
              callback(getError("Unable to create folder", dirPath));
            }
          }
          fileEntries.reverse().reduce(function(next, entry) {
            return function(err) {
              if (err) {
                next(err);
              } else {
                const entryName = pth.normalize(canonical(entry.entryName));
                const filePath = sanitize(targetPath, entryName);
                entry.getDataAsync(function(content, err_1) {
                  if (err_1) {
                    next(err_1);
                  } else if (!content) {
                    next(Utils.Errors.CANT_EXTRACT_FILE());
                  } else {
                    const fileAttr = keepOriginalPermission ? entry.header.fileAttr : void 0;
                    filetools.writeFileToAsync(filePath, content, overwrite, fileAttr, function(succ) {
                      if (!succ) {
                        next(getError("Unable to write file", filePath));
                      }
                      filetools.fs.utimes(filePath, entry.header.time, entry.header.time, function(err_2) {
                        if (err_2) {
                          next(getError("Unable to set times", filePath));
                        } else {
                          next();
                        }
                      });
                    });
                  }
                });
              }
            };
          }, callback)();
        },
        /**
         * Writes the newly created zip file to disk at the specified location or if a zip was opened and no ``targetFileName`` is provided, it will overwrite the opened zip
         *
         * @param {string} targetFileName
         * @param {function} callback
         */
        writeZip: function(targetFileName, callback) {
          if (arguments.length === 1) {
            if (typeof targetFileName === "function") {
              callback = targetFileName;
              targetFileName = "";
            }
          }
          if (!targetFileName && opts.filename) {
            targetFileName = opts.filename;
          }
          if (!targetFileName) return;
          var zipData = _zip.compressToBuffer();
          if (zipData) {
            var ok = filetools.writeFileTo(targetFileName, zipData, true);
            if (typeof callback === "function") callback(!ok ? new Error("failed") : null, "");
          }
        },
        /**
                 *
                 * @param {string} targetFileName
                 * @param {object} [props]
                 * @param {boolean} [props.overwrite=true] If the file already exists at the target path, the file will be overwriten if this is true.
                 * @param {boolean} [props.perm] The file will be set as the permission from the entry if this is true.
        
                 * @returns {Promise<void>}
                 */
        writeZipPromise: function(targetFileName, props) {
          const { overwrite, perm } = Object.assign({ overwrite: true }, props);
          return new Promise((resolve2, reject) => {
            if (!targetFileName && opts.filename) targetFileName = opts.filename;
            if (!targetFileName) reject("ADM-ZIP: ZIP File Name Missing");
            this.toBufferPromise().then((zipData) => {
              const ret = (done) => done ? resolve2(done) : reject("ADM-ZIP: Wasn't able to write zip file");
              filetools.writeFileToAsync(targetFileName, zipData, overwrite, perm, ret);
            }, reject);
          });
        },
        /**
         * @returns {Promise<Buffer>} A promise to the Buffer.
         */
        toBufferPromise: function() {
          return new Promise((resolve2, reject) => {
            _zip.toAsyncBuffer(resolve2, reject);
          });
        },
        /**
         * Returns the content of the entire zip file as a Buffer object
         *
         * @prop {function} [onSuccess]
         * @prop {function} [onFail]
         * @prop {function} [onItemStart]
         * @prop {function} [onItemEnd]
         * @returns {Buffer}
         */
        toBuffer: function(onSuccess, onFail, onItemStart, onItemEnd) {
          if (typeof onSuccess === "function") {
            _zip.toAsyncBuffer(onSuccess, onFail, onItemStart, onItemEnd);
            return null;
          }
          return _zip.compressToBuffer();
        }
      };
    };
  }
});

// scripts/template-preflight.ts
var template_preflight_exports = {};
__export(template_preflight_exports, {
  runTemplatePreflight: () => runTemplatePreflight
});
module.exports = __toCommonJS(template_preflight_exports);
var import_node_child_process = require("node:child_process");
var import_promises = require("node:fs/promises");
var import_node_os = require("node:os");
var import_node_path = require("node:path");
var import_adm_zip2 = __toESM(require_adm_zip());

// src/website-agent/media.constants.ts
var MEDIA_CATEGORIES = [
  {
    key: "content_image",
    label: "Content images",
    accept: ["image/jpeg", "image/png", "image/webp"],
    maxSizeBytes: 5 * 1024 * 1024,
    maxFiles: 200
  },
  {
    key: "business_logo",
    label: "Business logo",
    accept: ["image/jpeg", "image/png", "image/webp"],
    maxSizeBytes: 5 * 1024 * 1024,
    maxFiles: 1
  },
  {
    key: "website_banner",
    label: "Website banner images",
    accept: ["image/jpeg", "image/png", "image/webp"],
    maxSizeBytes: 5 * 1024 * 1024,
    maxFiles: 10
  },
  {
    key: "gallery",
    label: "Gallery images",
    accept: ["image/jpeg", "image/png", "image/webp"],
    maxSizeBytes: 5 * 1024 * 1024,
    maxFiles: 30
  },
  {
    key: "product",
    label: "Product images",
    accept: ["image/jpeg", "image/png", "image/webp"],
    maxSizeBytes: 5 * 1024 * 1024,
    maxFiles: 50
  },
  {
    key: "service",
    label: "Service images",
    accept: ["image/jpeg", "image/png", "image/webp"],
    maxSizeBytes: 5 * 1024 * 1024,
    maxFiles: 50
  },
  {
    key: "shop_front",
    label: "Shop front images",
    accept: ["image/jpeg", "image/png", "image/webp"],
    maxSizeBytes: 5 * 1024 * 1024,
    maxFiles: 10
  },
  {
    key: "company_document",
    label: "Company documents",
    accept: ["application/pdf", "image/jpeg", "image/png", "image/webp"],
    maxSizeBytes: 10 * 1024 * 1024,
    maxFiles: 10
  },
  {
    key: "brochure_pdf",
    label: "Brochure PDF",
    accept: ["application/pdf"],
    maxSizeBytes: 10 * 1024 * 1024,
    maxFiles: 5
  },
  {
    key: "restaurant_menu_pdf",
    label: "Restaurant menu PDF",
    accept: ["application/pdf"],
    maxSizeBytes: 10 * 1024 * 1024,
    maxFiles: 5
  }
];

// src/common/marketplace-site-data.ts
var MEDIA_ALIASES = {
  business_logo: ["logo"],
  website_banner: ["hero", "banners"],
  gallery: ["gallery"],
  product: ["products"],
  service: ["services"],
  shop_front: ["shopFront"],
  content_image: ["contentImages"],
  company_document: ["documents"],
  brochure_pdf: ["brochures"],
  restaurant_menu_pdf: ["menus"]
};
function buildTemplateValidationSiteData(content, requiredPages = []) {
  return {
    project: {
      id: "template-validation",
      title: "Template Validation",
      status: "APPROVED"
    },
    shop: {
      businessName: "Template Validation Shop",
      description: "Validation build payload that mirrors marketplace-generated site data.",
      contact: {
        phone: "",
        email: "",
        whatsapp: ""
      },
      address: {
        line1: "",
        city: "",
        district: "",
        province: "",
        postalCode: ""
      },
      social: {
        facebook: "",
        instagram: "",
        tiktok: "",
        youtube: "",
        linkedin: "",
        website: ""
      },
      logoUrl: ""
    },
    template: {
      id: "template-validation",
      name: "Template Validation",
      engine: "NEXT_STATIC_EXPORT",
      structure: null
    },
    requirements: {
      websiteType: "",
      mainPurpose: "",
      targetCustomers: "",
      preferredLanguage: "",
      preferredColorTheme: "",
      preferredStyle: "",
      requiredPages,
      requiredFeatures: [],
      customerSpecialRequirements: ""
    },
    content: content ?? {},
    media: createEmptyMediaMap(),
    seo: null
  };
}
function createEmptyMediaMap() {
  const media = {};
  for (const category of MEDIA_CATEGORIES) {
    media[category.key] = [];
    for (const alias of MEDIA_ALIASES[category.key] ?? []) {
      if (!media[alias]) {
        media[alias] = [];
      }
    }
  }
  return media;
}

// src/common/template-package-archive.ts
var import_adm_zip = __toESM(require_adm_zip());
var FORBIDDEN_DIRECTORY_SEGMENTS = /* @__PURE__ */ new Set([
  ".cache",
  ".git",
  ".next",
  ".npm",
  ".pnpm-store",
  ".turbo",
  "__macosx",
  "node_modules"
]);
var FORBIDDEN_GENERATED_DIRECTORIES = /* @__PURE__ */ new Set([
  "build",
  "coverage",
  "dist",
  "out"
]);
function inspectTemplatePackageArchive(buffer) {
  let entries;
  try {
    entries = new import_adm_zip.default(buffer).getEntries();
  } catch {
    throw new Error("Template package is not a valid ZIP archive.");
  }
  const forbiddenEntries = /* @__PURE__ */ new Set();
  const entryNames = [];
  for (const entry of entries) {
    const normalizedName = normalizeTemplatePackageEntryName(entry.entryName);
    entryNames.push(normalizedName);
    if (isUnsafeTemplatePackageEntryName(normalizedName)) {
      throw new Error(
        `Template ZIP contains an unsafe entry: ${entry.entryName || "(empty path)"}.`
      );
    }
    if (!entry.isDirectory && isForbiddenTemplatePackagePath(normalizedName)) {
      forbiddenEntries.add(normalizedName);
    } else if (entry.isDirectory && isForbiddenTemplatePackagePath(normalizedName)) {
      forbiddenEntries.add(normalizedName);
    }
  }
  return {
    entries: entryNames,
    forbiddenEntries: [...forbiddenEntries]
  };
}
function formatTemplatePackageArchivePolicyError(forbiddenEntries) {
  const examples = forbiddenEntries.slice(0, 8);
  const remaining = forbiddenEntries.length - examples.length;
  return [
    "Template ZIP contains generated, cached, secret, log, or nested archive files that must be removed.",
    `Remove: ${examples.join(", ")}${remaining > 0 ? `, and ${remaining} more` : ""}.`,
    "Create a clean source-only ZIP and upload it again."
  ].join(" ");
}
function normalizeTemplatePackageEntryName(entryName) {
  return entryName.replace(/\\/g, "/").replace(/^\.\//, "");
}
function isUnsafeTemplatePackageEntryName(normalizedName) {
  const segments = getSegments(normalizedName);
  return !normalizedName || normalizedName.includes("\0") || normalizedName.startsWith("/") || /^[a-z]:\//i.test(normalizedName) || segments.includes("..");
}
function isForbiddenTemplatePackagePath(entryName) {
  const normalizedName = normalizeTemplatePackageEntryName(entryName);
  const segments = getSegments(normalizedName);
  const fileName = segments.at(-1) ?? "";
  const hasForbiddenDirectory = segments.some(
    (segment) => FORBIDDEN_DIRECTORY_SEGMENTS.has(segment)
  );
  const hasYarnCache = segments[0] === ".yarn" && segments[1] === "cache";
  const hasGeneratedDirectory = segments.some(
    (segment) => FORBIDDEN_GENERATED_DIRECTORIES.has(segment)
  );
  const isEnvironmentFile = fileName === ".env" || fileName.startsWith(".env.");
  const isNestedArchive = fileName.endsWith(".zip");
  const isLogFile = fileName.endsWith(".log");
  const isBuildInfo = fileName.endsWith(".tsbuildinfo");
  const isOsMetadata = fileName === ".ds_store" || fileName === "thumbs.db";
  return hasForbiddenDirectory || hasYarnCache || hasGeneratedDirectory || isEnvironmentFile || isNestedArchive || isLogFile || isBuildInfo || isOsMetadata;
}
function getSegments(normalizedName) {
  return normalizedName.split("/").map((segment) => segment.trim().toLowerCase()).filter(Boolean);
}

// src/common/template-editor-schema.ts
var SECTION_METADATA = {
  common: { label: "Common Content" },
  home: { label: "Home Page", pageKey: "home" },
  about: { label: "About Page", pageKey: "about_us" },
  services: { label: "Services", pageKey: "services" },
  products: { label: "Products", pageKey: "products" },
  gallery: { label: "Gallery", pageKey: "gallery" },
  contact: { label: "Contact Page", pageKey: "contact" },
  additionalPages: { label: "Additional Pages" }
};
var PRIMITIVE_TYPES = /* @__PURE__ */ new Set([
  "text",
  "textarea",
  "email",
  "tel",
  "url",
  "image",
  "number",
  "boolean",
  "select"
]);
var STANDARD_EDITOR_SCHEMA = {
  version: 1,
  sections: [
    {
      id: "common",
      path: "common",
      label: "Common Content",
      type: "object",
      fields: [
        {
          key: "logoUrl",
          type: "image",
          label: "Website logo",
          description: "Used by templates that read content.common.logoUrl or merchant.logoUrl."
        }
      ]
    }
  ]
};
function normalizeTemplateEditorSchema(input) {
  if (!input || typeof input !== "object") {
    return null;
  }
  const candidate = input;
  const sectionCandidates = Array.isArray(candidate.sections) ? candidate.sections : [];
  const sections = sectionCandidates.map((section) => normalizeSection(section)).filter((section) => Boolean(section));
  if (sections.length === 0) {
    return null;
  }
  return {
    version: typeof candidate.version === "number" && Number.isFinite(candidate.version) ? candidate.version : 1,
    sections
  };
}
function deriveTemplateEditorSchema(contentDefaults, manifestPages = []) {
  const pageLabelMap = new Map(
    manifestPages.map((page) => [page.id, page.label])
  );
  const sections = Object.entries(contentDefaults).map(([key, value]) => deriveSection(key, value, pageLabelMap)).filter((section) => Boolean(section));
  return {
    version: 1,
    sections
  };
}
function canonicalizeTemplateEditorSchema(schema) {
  if (!schema) {
    return null;
  }
  const sectionsByPath = /* @__PURE__ */ new Map();
  for (const section of schema.sections) {
    const existing = sectionsByPath.get(section.path);
    sectionsByPath.set(
      section.path,
      existing ? mergeSections(existing, section) : section
    );
  }
  const sections = [...sectionsByPath.values()];
  const sectionPaths = sections.map((section) => section.path);
  const canonicalSections = sections.map((section) => {
    const inheritedNodes = sections.filter(
      (candidate) => isDescendantEditorPath(section.path, candidate.path)
    ).sort(
      (left, right) => editorPathDepth(right.path) - editorPathDepth(left.path)
    ).map(
      (ancestor) => findSchemaSectionAtPath(
        { ...schema, sections: [ancestor] },
        section.path
      )
    ).filter((node) => Boolean(node));
    const enrichedSection = inheritedNodes.reduce(
      (primary, fallback) => mergeSections(primary, fallback),
      section
    );
    const delegatedPaths = new Set(
      sectionPaths.filter(
        (candidate) => candidate !== section.path && isDescendantEditorPath(candidate, section.path)
      )
    );
    return omitSectionPaths(enrichedSection, delegatedPaths);
  }).filter((section) => Boolean(section));
  return { ...schema, sections: canonicalSections };
}
function findDuplicateTemplateEditorPaths(schema) {
  if (!schema) {
    return [];
  }
  const seen = /* @__PURE__ */ new Map();
  const duplicates = [];
  const reported = /* @__PURE__ */ new Set();
  const record = (path, kind, sectionId) => {
    const canonicalPath = normalizeEditorPathPattern(path);
    const first = seen.get(canonicalPath);
    if (!first) {
      seen.set(canonicalPath, { kind, sectionId });
      return;
    }
    if (reported.has(canonicalPath)) {
      return;
    }
    reported.add(canonicalPath);
    duplicates.push({
      path: canonicalPath,
      firstKind: first.kind,
      duplicateKind: kind,
      firstSectionId: first.sectionId,
      duplicateSectionId: sectionId
    });
  };
  const visit = (path, node, sectionId) => {
    if (node.type === "object") {
      for (const field of node.fields ?? []) {
        visit(appendPath(path, field.key), field, sectionId);
      }
      return;
    }
    if (node.type === "list") {
      const listPath = normalizeEditorPathPattern(path);
      record(listPath, "list", sectionId);
      const itemPath = `${listPath}[*]`;
      if (node.itemField) {
        record(itemPath, "field", sectionId);
      }
      for (const field of node.fields ?? []) {
        visit(appendPath(itemPath, field.key), field, sectionId);
      }
      return;
    }
    record(path, "field", sectionId);
  };
  for (const section of schema.sections) {
    visit(section.path, section, section.id);
  }
  return duplicates;
}
function mergeTemplateEditorSchemas(schema, fallbackSchema) {
  if (!schema) {
    return canonicalizeTemplateEditorSchema(fallbackSchema);
  }
  if (!fallbackSchema) {
    return canonicalizeTemplateEditorSchema(schema);
  }
  const primary = canonicalizeTemplateEditorSchema(schema) ?? schema;
  const fallback = canonicalizeTemplateEditorSchema(fallbackSchema) ?? fallbackSchema;
  const primaryPaths = primary.sections.map((section) => section.path);
  const mergedSections = primary.sections.map((section) => {
    const fallbackNode = findSchemaSectionAtPath(fallback, section.path);
    if (!fallbackNode) {
      return section;
    }
    const delegatedPaths = new Set(
      primaryPaths.filter(
        (candidate) => candidate !== section.path && isDescendantEditorPath(candidate, section.path)
      )
    );
    const prunedFallback = omitSectionPaths(fallbackNode, delegatedPaths);
    return prunedFallback ? mergeSections(section, prunedFallback) : section;
  });
  const primaryRootPaths = new Set(primary.sections.map(({ path }) => path));
  const remainingFallbackSections = fallback.sections.filter((section) => !primaryRootPaths.has(section.path)).map(
    (section) => omitSectionPaths(
      section,
      new Set(
        primaryPaths.filter(
          (candidate) => isDescendantEditorPath(candidate, section.path)
        )
      )
    )
  ).filter((section) => Boolean(section));
  return canonicalizeTemplateEditorSchema({
    ...fallbackSchema,
    ...schema,
    sections: [...mergedSections, ...remainingFallbackSections]
  });
}
function addStandardTemplateEditorFields(schema) {
  return schema ? mergeTemplateEditorSchemas(schema, STANDARD_EDITOR_SCHEMA) : null;
}
function normalizeSection(input) {
  if (!input || typeof input !== "object") {
    return null;
  }
  const candidate = input;
  const id = normalizeString(candidate.id);
  const path = normalizeString(candidate.path);
  const label = normalizeString(candidate.label);
  const type = normalizeNodeType(candidate.type);
  if (!id || !path || !label || !type) {
    return null;
  }
  const common = {
    id,
    path,
    label,
    description: normalizeString(candidate.description) || void 0,
    required: typeof candidate.required === "boolean" ? candidate.required : void 0,
    placeholder: normalizeString(candidate.placeholder) || void 0,
    maxLength: normalizeMaxLength(candidate.maxLength),
    recommendedWidth: normalizeImageDimension(candidate.recommendedWidth),
    recommendedHeight: normalizeImageDimension(candidate.recommendedHeight),
    pageKey: normalizeString(candidate.pageKey) || void 0,
    ...normalizeTemplateSharedFieldKeyProperty(candidate.sharedFieldKey)
  };
  if (type === "object") {
    const fields = normalizeFieldList(candidate.fields);
    return {
      ...common,
      type,
      fields
    };
  }
  if (type === "list") {
    const fields = normalizeFieldList(candidate.fields);
    const itemField = normalizeItemField(candidate.itemField);
    if (fields.length === 0 && !itemField) {
      return null;
    }
    return {
      ...common,
      type,
      fields: fields.length > 0 ? fields : void 0,
      itemField: itemField ?? void 0,
      itemLabel: normalizeString(candidate.itemLabel) || void 0,
      minItems: normalizeListBound(candidate.minItems),
      maxItems: normalizeListBound(candidate.maxItems)
    };
  }
  return {
    ...common,
    type,
    options: type === "select" ? normalizeOptions(candidate.options) : void 0
  };
}
function omitSectionPaths(section, hiddenPaths) {
  if (hiddenPaths.has(section.path)) {
    return null;
  }
  if (section.type === "object") {
    const fields = (section.fields ?? []).map((field) => omitFieldPaths(field, section.path, hiddenPaths)).filter((field) => Boolean(field));
    if (fields.length === 0) {
      return null;
    }
    return {
      ...section,
      fields
    };
  }
  if (section.type === "list") {
    const fields = (section.fields ?? []).map((field) => omitFieldPaths(field, section.path, hiddenPaths)).filter((field) => Boolean(field));
    if ((section.fields?.length ?? 0) > 0 && fields.length === 0 && !section.itemField) {
      return null;
    }
    return {
      ...section,
      fields: fields.length > 0 ? fields : void 0
    };
  }
  return section;
}
function omitFieldPaths(field, parentPath, hiddenPaths) {
  const fieldPath = appendPath(parentPath, field.key);
  if (hiddenPaths.has(fieldPath)) {
    return null;
  }
  if (field.type === "object") {
    const fields = field.fields.map((child) => omitFieldPaths(child, fieldPath, hiddenPaths)).filter((child) => Boolean(child));
    if (fields.length === 0) {
      return null;
    }
    return {
      ...field,
      fields
    };
  }
  if (field.type === "list") {
    const fields = (field.fields ?? []).map((child) => omitFieldPaths(child, fieldPath, hiddenPaths)).filter((child) => Boolean(child));
    if ((field.fields?.length ?? 0) > 0 && fields.length === 0 && !field.itemField) {
      return null;
    }
    return {
      ...field,
      fields: fields.length > 0 ? fields : void 0
    };
  }
  return field;
}
function normalizeFieldList(input) {
  if (!Array.isArray(input)) {
    return [];
  }
  return input.map((field) => normalizeField(field)).filter((field) => Boolean(field));
}
function normalizeField(input) {
  if (!input || typeof input !== "object") {
    return null;
  }
  const candidate = input;
  const key = normalizeString(candidate.key);
  const label = normalizeString(candidate.label);
  const type = normalizeNodeType(candidate.type);
  if (!key || !label || !type) {
    return null;
  }
  const common = {
    key,
    label,
    description: normalizeString(candidate.description) || void 0,
    required: typeof candidate.required === "boolean" ? candidate.required : void 0,
    placeholder: normalizeString(candidate.placeholder) || void 0,
    maxLength: normalizeMaxLength(candidate.maxLength),
    recommendedWidth: normalizeImageDimension(candidate.recommendedWidth),
    recommendedHeight: normalizeImageDimension(candidate.recommendedHeight),
    ...normalizeTemplateSharedFieldKeyProperty(candidate.sharedFieldKey)
  };
  if (type === "object") {
    return {
      ...common,
      type,
      fields: normalizeFieldList(candidate.fields)
    };
  }
  if (type === "list") {
    const fields = normalizeFieldList(candidate.fields);
    const itemField = normalizeItemField(candidate.itemField);
    if (fields.length === 0 && !itemField) {
      return null;
    }
    return {
      ...common,
      type,
      fields: fields.length > 0 ? fields : void 0,
      itemField: itemField ?? void 0,
      itemLabel: normalizeString(candidate.itemLabel) || void 0,
      minItems: normalizeListBound(candidate.minItems),
      maxItems: normalizeListBound(candidate.maxItems)
    };
  }
  return {
    ...common,
    type,
    options: type === "select" ? normalizeOptions(candidate.options) : void 0
  };
}
function normalizeItemField(input) {
  if (!input || typeof input !== "object") {
    return null;
  }
  const candidate = input;
  const label = normalizeString(candidate.label);
  const type = normalizePrimitiveType(candidate.type);
  if (!label || !type) {
    return null;
  }
  return {
    label,
    type,
    description: normalizeString(candidate.description) || void 0,
    required: typeof candidate.required === "boolean" ? candidate.required : void 0,
    placeholder: normalizeString(candidate.placeholder) || void 0,
    maxLength: normalizeMaxLength(candidate.maxLength),
    recommendedWidth: normalizeImageDimension(candidate.recommendedWidth),
    recommendedHeight: normalizeImageDimension(candidate.recommendedHeight),
    ...normalizeTemplateSharedFieldKeyProperty(candidate.sharedFieldKey),
    options: type === "select" ? normalizeOptions(candidate.options) : void 0
  };
}
function normalizeTemplateSharedFieldKeyProperty(input) {
  return typeof input === "string" && input.trim() ? { sharedFieldKey: input.trim() } : {};
}
function normalizeOptions(input) {
  if (!Array.isArray(input)) {
    return void 0;
  }
  const options = input.map((value) => normalizeString(value)).filter((value) => Boolean(value));
  return options.length > 0 ? options : void 0;
}
function normalizeMaxLength(input) {
  return typeof input === "number" && Number.isInteger(input) && input > 0 && input <= 1e4 ? input : void 0;
}
function normalizeImageDimension(input) {
  return typeof input === "number" && Number.isSafeInteger(input) && input > 0 ? input : void 0;
}
function normalizeListBound(input) {
  return typeof input === "number" && Number.isSafeInteger(input) && input >= 0 ? input : void 0;
}
function normalizeNodeType(input) {
  if (input === "object") {
    return input;
  }
  if (input === "list" || input === "array") {
    return "list";
  }
  return normalizePrimitiveType(input);
}
function normalizePrimitiveType(input) {
  return typeof input === "string" && PRIMITIVE_TYPES.has(input) ? input : null;
}
function deriveSection(key, value, pageLabelMap) {
  const metadata = SECTION_METADATA[key];
  const exactPageKey = pageLabelMap.has(key) ? key : void 0;
  const legacyAboutPageKey = !exactPageKey && key === "about" && pageLabelMap.has("about_us") ? "about_us" : void 0;
  const pageKey = exactPageKey || legacyAboutPageKey || metadata?.pageKey;
  const label = (pageKey ? pageLabelMap.get(pageKey) : void 0) || metadata?.label || humanizeKey(key);
  if (Array.isArray(value)) {
    return deriveListSection(key, label, pageKey, value);
  }
  if (isPlainObject(value)) {
    return {
      id: key,
      path: key,
      label,
      pageKey,
      type: "object",
      fields: Object.entries(value).map(
        ([childKey, childValue]) => deriveField(childKey, childValue)
      )
    };
  }
  return {
    id: key,
    path: key,
    label,
    pageKey,
    ...derivePrimitivePresentation(key, value)
  };
}
function deriveField(key, value) {
  const label = humanizeKey(key);
  if (Array.isArray(value)) {
    return deriveListField(key, label, value);
  }
  if (isPlainObject(value)) {
    return {
      key,
      label,
      type: "object",
      fields: Object.entries(value).map(
        ([childKey, childValue]) => deriveField(childKey, childValue)
      )
    };
  }
  return {
    key,
    label,
    ...derivePrimitivePresentation(key, value)
  };
}
function deriveListSection(key, label, pageKey, value) {
  const sample = mergeObjectSamples(value);
  const itemLabel = singularize(label);
  if (isPlainObject(sample)) {
    return {
      id: key,
      path: key,
      label,
      pageKey,
      type: "list",
      itemLabel,
      fields: Object.entries(sample).map(
        ([childKey, childValue]) => deriveField(childKey, childValue)
      )
    };
  }
  return {
    id: key,
    path: key,
    label,
    pageKey,
    type: "list",
    itemLabel,
    itemField: {
      label: itemLabel,
      ...derivePrimitivePresentation(key, sample)
    }
  };
}
function deriveListField(key, label, value) {
  const sample = mergeObjectSamples(value);
  const itemLabel = singularize(label);
  if (isPlainObject(sample)) {
    return {
      key,
      label,
      type: "list",
      itemLabel,
      fields: Object.entries(sample).map(
        ([childKey, childValue]) => deriveField(childKey, childValue)
      )
    };
  }
  return {
    key,
    label,
    type: "list",
    itemLabel,
    itemField: {
      label: itemLabel,
      ...derivePrimitivePresentation(key, sample)
    }
  };
}
function mergeSections(primary, fallback) {
  const common = {
    ...fallback,
    ...primary,
    pageKey: primary.pageKey ?? fallback.pageKey,
    description: primary.description ?? fallback.description,
    placeholder: primary.placeholder ?? fallback.placeholder
  };
  if (primary.type === "object" && fallback.type === "object") {
    return {
      ...common,
      type: "object",
      fields: mergeFieldLists(primary.fields ?? [], fallback.fields ?? [])
    };
  }
  if (primary.type === "list" && fallback.type === "list") {
    const fields = mergeFieldLists(primary.fields ?? [], fallback.fields ?? []);
    return {
      ...common,
      type: "list",
      fields: fields.length > 0 ? fields : void 0,
      itemField: mergePrimitiveItemFields(
        primary.itemField,
        fallback.itemField
      ),
      itemLabel: primary.itemLabel ?? fallback.itemLabel,
      minItems: primary.minItems ?? fallback.minItems,
      maxItems: primary.maxItems ?? fallback.maxItems
    };
  }
  return {
    ...primary,
    recommendedWidth: primary.recommendedWidth ?? fallback.recommendedWidth,
    recommendedHeight: primary.recommendedHeight ?? fallback.recommendedHeight
  };
}
function mergeFieldLists(primaryFields, fallbackFields) {
  const fallbackByKey = new Map(
    fallbackFields.map((field) => [field.key, field])
  );
  const mergedFields = primaryFields.map((field) => {
    const fallback = fallbackByKey.get(field.key);
    fallbackByKey.delete(field.key);
    return fallback ? mergeFields(field, fallback) : field;
  });
  return [...mergedFields, ...fallbackByKey.values()];
}
function mergeFields(primary, fallback) {
  const common = {
    ...fallback,
    ...primary,
    description: primary.description ?? fallback.description,
    placeholder: primary.placeholder ?? fallback.placeholder
  };
  if (primary.type === "object" && fallback.type === "object") {
    return {
      ...common,
      type: "object",
      fields: mergeFieldLists(primary.fields, fallback.fields)
    };
  }
  if (primary.type === "list" && fallback.type === "list") {
    const fields = mergeFieldLists(primary.fields ?? [], fallback.fields ?? []);
    return {
      ...common,
      type: "list",
      fields: fields.length > 0 ? fields : void 0,
      itemField: mergePrimitiveItemFields(
        primary.itemField,
        fallback.itemField
      ),
      itemLabel: primary.itemLabel ?? fallback.itemLabel,
      minItems: primary.minItems ?? fallback.minItems,
      maxItems: primary.maxItems ?? fallback.maxItems
    };
  }
  return {
    ...primary,
    recommendedWidth: primary.recommendedWidth ?? fallback.recommendedWidth,
    recommendedHeight: primary.recommendedHeight ?? fallback.recommendedHeight
  };
}
function mergePrimitiveItemFields(primary, fallback) {
  if (!primary) return fallback;
  if (!fallback || primary.type !== fallback.type) return primary;
  return {
    ...fallback,
    ...primary,
    recommendedWidth: primary.recommendedWidth ?? fallback.recommendedWidth,
    recommendedHeight: primary.recommendedHeight ?? fallback.recommendedHeight
  };
}
function findSchemaSectionAtPath(schema, targetPath) {
  const asSection = (field, path, shopOwner) => {
    const { key, ...node } = field;
    void key;
    return {
      ...node,
      id: shopOwner.id,
      path,
      pageKey: shopOwner.pageKey
    };
  };
  const visitField = (field, path, shopOwner) => {
    if (normalizeEditorPathPattern(path) === normalizeEditorPathPattern(targetPath)) {
      return asSection(field, path, shopOwner);
    }
    if (field.type === "object") {
      for (const child of field.fields) {
        const found = visitField(child, appendPath(path, child.key), shopOwner);
        if (found) return found;
      }
    }
    if (field.type === "list") {
      const itemPath = `${normalizeEditorPathPattern(path)}[*]`;
      for (const child of field.fields ?? []) {
        const found = visitField(child, appendPath(itemPath, child.key), shopOwner);
        if (found) return found;
      }
    }
    return null;
  };
  for (const section of schema.sections) {
    if (normalizeEditorPathPattern(section.path) === normalizeEditorPathPattern(targetPath)) {
      return section;
    }
    if (section.type === "object") {
      for (const field of section.fields ?? []) {
        const found = visitField(
          field,
          appendPath(section.path, field.key),
          section
        );
        if (found) return found;
      }
    }
    if (section.type === "list") {
      const itemPath = `${normalizeEditorPathPattern(section.path)}[*]`;
      for (const field of section.fields ?? []) {
        const found = visitField(
          field,
          appendPath(itemPath, field.key),
          section
        );
        if (found) return found;
      }
    }
  }
  return null;
}
function isDescendantEditorPath(candidate, parent) {
  const normalizedCandidate = normalizeEditorPathPattern(candidate);
  const normalizedParent = normalizeEditorPathPattern(parent);
  return normalizedCandidate.startsWith(`${normalizedParent}.`) || normalizedCandidate.startsWith(`${normalizedParent}[`);
}
function normalizeEditorPathPattern(path) {
  return path.replace(/\[\d+\]/g, "[*]").trim();
}
function editorPathDepth(path) {
  return normalizeEditorPathPattern(path).split(/\.|\[/).filter(Boolean).length;
}
function mergeObjectSamples(values) {
  const objectSamples = values.filter(isPlainObject);
  if (objectSamples.length === 0) {
    return values.find((item) => item !== null && item !== void 0);
  }
  return objectSamples.reduce(
    (merged, sample) => mergeSampleObjects(merged, sample),
    {}
  );
}
function mergeSampleObjects(base, override) {
  const merged = { ...base };
  for (const [key, value] of Object.entries(override)) {
    const existing = merged[key];
    if (isPlainObject(existing) && isPlainObject(value)) {
      merged[key] = mergeSampleObjects(existing, value);
      continue;
    }
    if (Array.isArray(existing) && Array.isArray(value)) {
      merged[key] = [...existing, ...value];
      continue;
    }
    if (existing === void 0 || existing === null || Array.isArray(existing) && existing.length === 0) {
      merged[key] = value;
    }
  }
  return merged;
}
function derivePrimitivePresentation(key, value) {
  const type = inferPrimitiveType(key, value);
  if (type !== "image" || typeof value !== "string" || !value.trim()) {
    return { type };
  }
  try {
    const url = new URL(value, "https://marketplace-template.invalid");
    const width = normalizeImageDimension(
      Number(url.searchParams.get("w") ?? url.searchParams.get("width"))
    );
    const height = normalizeImageDimension(
      Number(url.searchParams.get("h") ?? url.searchParams.get("height"))
    );
    return {
      type,
      ...width ? { recommendedWidth: width } : {},
      ...height ? { recommendedHeight: height } : {}
    };
  } catch {
    return { type };
  }
}
function inferPrimitiveType(key, value) {
  if (typeof value === "boolean") {
    return "boolean";
  }
  if (typeof value === "number") {
    return "number";
  }
  const normalizedKey = key.toLowerCase();
  if (normalizedKey.includes("email")) {
    return "email";
  }
  if (normalizedKey.includes("phone") || normalizedKey.includes("mobile") || normalizedKey.includes("whatsapp") || normalizedKey.includes("contactnumber")) {
    return "tel";
  }
  if (normalizedKey.includes("image") || normalizedKey.includes("logo") || normalizedKey.includes("banner") || normalizedKey.includes("thumbnail") || normalizedKey.includes("photo")) {
    return "image";
  }
  if (normalizedKey.includes("url") || normalizedKey.includes("link") || typeof value === "string" && /^https?:\/\//i.test(value.trim())) {
    return "url";
  }
  if (normalizedKey.includes("description") || normalizedKey.includes("about") || normalizedKey.includes("mission") || normalizedKey.includes("vision") || normalizedKey.includes("history") || normalizedKey.includes("hours") || normalizedKey.includes("address") || normalizedKey.includes("body") || typeof value === "string" && value.length > 120) {
    return "textarea";
  }
  return "text";
}
function appendPath(basePath, key) {
  return basePath ? `${basePath}.${key}` : key;
}
function normalizeString(value) {
  return typeof value === "string" ? value.trim() : "";
}
function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
function humanizeKey(key) {
  return key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").replace(/\b\w/g, (character) => character.toUpperCase());
}
function singularize(label) {
  if (/ies$/i.test(label)) {
    return label.replace(/ies$/i, "y");
  }
  if (/s$/i.test(label) && !/ss$/i.test(label)) {
    return label.replace(/s$/i, "");
  }
  return label;
}

// src/common/visual-customization.ts
var VISUAL_CUSTOMIZATION_VERSION = 1;
var COLOR_KEYS = [
  "primary",
  "secondary",
  "accent",
  "background",
  "text",
  "surface",
  "surfaceAlt",
  "heading",
  "mutedText",
  "border",
  "headerBackground",
  "footerBackground",
  "cardBackground",
  "buttonBackground",
  "buttonText"
];
var TYPOGRAPHY_KEYS = [
  "headingFont",
  "bodyFont",
  "baseSize",
  "headingScale",
  "bodyLineHeight",
  "headingLineHeight",
  "headingWeight",
  "bodyWeight",
  "letterSpacing"
];
var SPACING_KEYS = [
  "heroMinHeight",
  "sectionPadding",
  "contentMaxWidth",
  "containerPadding",
  "sectionGap",
  "elementGap",
  "gridGap"
];
var LAYOUT_KEYS = [
  "textAlign",
  "contentAlign",
  "heroTextAlign",
  "cardTextAlign",
  "gridColumns"
];
var COMPONENT_KEYS = [
  "cardWidth",
  "cardMinHeight",
  "cardPadding",
  "cardRadius",
  "cardBorderWidth",
  "cardShadow",
  "buttonPadding",
  "buttonRadius",
  "buttonShadow",
  "imageRadius",
  "headerHeight"
];
var SECTION_STRING_KEYS = [
  "backgroundColor",
  "textColor",
  "headingColor",
  "minHeight",
  "padding",
  "contentMaxWidth",
  "gap",
  "textAlign",
  "contentAlign",
  "cardBackgroundColor",
  "cardWidth",
  "cardMinHeight",
  "cardRadius",
  "gridColumns"
];
function isPlainRecord(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
function safeDesignValue(value) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (trimmed.length > 160) return void 0;
  if (/[;{}<>\r\n]/.test(trimmed)) return void 0;
  if (/(?:url\s*\(|expression\s*\(|@import|javascript:)/i.test(trimmed)) {
    return void 0;
  }
  return trimmed;
}
function normalizeHexColor(value) {
  const normalized = value.trim().toLowerCase();
  const short = normalized.match(/^#([0-9a-f]{3})$/);
  if (short) {
    return `#${[...short[1]].map((digit) => digit.repeat(2)).join("")}`;
  }
  return /^#[0-9a-f]{6}$/.test(normalized) ? normalized : null;
}
function parseColorReplacements(value) {
  if (!isPlainRecord(value)) return void 0;
  const replacements = {};
  for (const [source, replacement] of Object.entries(value).slice(0, 64)) {
    if (typeof replacement !== "string") continue;
    const normalizedSource = normalizeHexColor(source);
    const normalizedReplacement = normalizeHexColor(replacement);
    if (!normalizedSource || !normalizedReplacement) continue;
    replacements[normalizedSource] = normalizedReplacement;
  }
  return Object.keys(replacements).length > 0 ? replacements : void 0;
}
function pickSafeStrings(value, keys) {
  if (!isPlainRecord(value)) return void 0;
  const result = {};
  for (const key of keys) {
    if (typeof value[key] !== "string") continue;
    const safe = safeDesignValue(value[key]);
    if (safe !== void 0) result[key] = safe;
  }
  return Object.keys(result).length > 0 ? result : void 0;
}
function isSafeSectionKey(key) {
  return /^[a-zA-Z0-9_-]{1,64}$/.test(key);
}
function emptyVisualCustomization() {
  return { version: VISUAL_CUSTOMIZATION_VERSION };
}
function parseVisualCustomization(value) {
  if (!isPlainRecord(value)) {
    return emptyVisualCustomization();
  }
  const colors = pickSafeStrings(value.colors, COLOR_KEYS);
  const colorReplacements = parseColorReplacements(value.colorReplacements);
  const typography = pickSafeStrings(value.typography, TYPOGRAPHY_KEYS);
  const spacing = pickSafeStrings(value.spacing, SPACING_KEYS);
  const layout = pickSafeStrings(value.layout, LAYOUT_KEYS);
  const components = pickSafeStrings(value.components, COMPONENT_KEYS);
  const sections = {};
  if (isPlainRecord(value.sections)) {
    for (const [key, sectionValue] of Object.entries(value.sections)) {
      if (!isSafeSectionKey(key) || !isPlainRecord(sectionValue)) continue;
      const strings = pickSafeStrings(sectionValue, SECTION_STRING_KEYS) ?? {};
      const section = { ...strings };
      if (typeof sectionValue.visible === "boolean") {
        section.visible = sectionValue.visible;
      }
      if (Object.keys(section).length > 0) sections[key] = section;
    }
  }
  return {
    version: VISUAL_CUSTOMIZATION_VERSION,
    ...colors ? { colors } : {},
    ...colorReplacements ? { colorReplacements } : {},
    ...typography ? { typography } : {},
    ...spacing ? { spacing } : {},
    ...layout ? { layout } : {},
    ...components ? { components } : {},
    ...Object.keys(sections).length > 0 ? { sections } : {}
  };
}
function parseThemeSchema(manifest) {
  if (!isPlainRecord(manifest)) return null;
  const themeSchema = manifest.themeSchema;
  if (!isPlainRecord(themeSchema)) return null;
  const parsedDefaults = parseVisualCustomization(
    isPlainRecord(themeSchema.defaults) ? { version: VISUAL_CUSTOMIZATION_VERSION, ...themeSchema.defaults } : null
  );
  const defaults = {
    ...parsedDefaults.colors ? { colors: parsedDefaults.colors } : {},
    ...parsedDefaults.typography ? { typography: parsedDefaults.typography } : {},
    ...parsedDefaults.spacing ? { spacing: parsedDefaults.spacing } : {},
    ...parsedDefaults.layout ? { layout: parsedDefaults.layout } : {},
    ...parsedDefaults.components ? { components: parsedDefaults.components } : {},
    ...parsedDefaults.sections ? { sections: parsedDefaults.sections } : {}
  };
  return {
    version: typeof themeSchema.version === "number" ? themeSchema.version : 1,
    tokens: Array.isArray(themeSchema.tokens) ? themeSchema.tokens.filter(
      (token) => typeof token === "string"
    ) : void 0,
    ...Object.keys(defaults).length > 0 ? { defaults } : {}
  };
}

// src/common/template-package-manifest.ts
var defaultErrorFactory = (message) => new Error(message);
function normalizeTemplatePackageManifest(input, errorFactory = defaultErrorFactory) {
  const fail = (message) => {
    throw errorFactory(message);
  };
  if (!input || typeof input !== "object") {
    fail("Template manifest is missing or invalid.");
  }
  const candidate = input;
  if (candidate.framework !== "nextjs-static-export") {
    fail('Template manifest framework must be "nextjs-static-export".');
  }
  if (typeof candidate.siteDataFile !== "string" || !candidate.siteDataFile.trim()) {
    fail("Template manifest siteDataFile is required.");
  }
  const version = typeof candidate.version === "number" && Number.isFinite(candidate.version) ? candidate.version : 1;
  const visualEditing = normalizeVisualEditingConfig(
    candidate.visualEditing,
    version,
    errorFactory
  );
  const editorSchema = normalizeTemplateEditorSchema(candidate.editorSchema);
  const themeSchema = parseThemeSchema(candidate);
  const colorPalette = Array.isArray(candidate.colorPalette) ? candidate.colorPalette.filter(
    (entry) => Boolean(entry) && typeof entry === "object"
  ).flatMap((entry) => {
    const color = typeof entry.color === "string" ? entry.color.trim().toLowerCase() : "";
    if (!/^#[0-9a-f]{6}$/.test(color)) return [];
    const usageCount = typeof entry.usageCount === "number" && Number.isFinite(entry.usageCount) ? Math.max(1, Math.floor(entry.usageCount)) : 1;
    return [{ color, usageCount }];
  }).slice(0, 40) : [];
  const duplicateEditorPaths = findDuplicateTemplateEditorPaths(editorSchema);
  if (duplicateEditorPaths.length > 0) {
    const examples = duplicateEditorPaths.slice(0, 5).map((duplicate) => `"${duplicate.path}"`).join(", ");
    fail(
      `Template editorSchema declares the same editable path in more than one place: ${examples}. Keep each primitive field and list in exactly one section; a dedicated nested section must not also be repeated inside its ancestor section.`
    );
  }
  return {
    framework: "nextjs-static-export",
    version,
    siteDataFile: candidate.siteDataFile.trim(),
    editorSchema,
    pages: Array.isArray(candidate.pages) ? candidate.pages.filter(
      (page) => Boolean(page) && typeof page === "object"
    ).map((page) => {
      const id = typeof page.id === "string" && page.id.trim() ? page.id.trim() : null;
      const label = typeof page.label === "string" && page.label.trim() ? page.label.trim() : null;
      if (!id || !label) {
        return fail(
          "Each template manifest page must include id and label."
        );
      }
      return {
        id,
        label,
        route: typeof page.route === "string" && page.route.trim() ? page.route.trim() : void 0,
        required: typeof page.required === "boolean" ? page.required : false,
        description: typeof page.description === "string" ? page.description.trim() : void 0
      };
    }) : void 0,
    visualEditing,
    ...themeSchema ? { themeSchema } : {},
    ...colorPalette.length > 0 ? { colorPalette } : {},
    outputDirectory: typeof candidate.outputDirectory === "string" ? candidate.outputDirectory.trim() : void 0,
    installCommand: typeof candidate.installCommand === "string" ? candidate.installCommand.trim() : void 0,
    buildCommand: typeof candidate.buildCommand === "string" ? candidate.buildCommand.trim() : void 0,
    basePathEnvVar: typeof candidate.basePathEnvVar === "string" ? candidate.basePathEnvVar.trim() : "NEXT_PUBLIC_SITE_BASE_PATH",
    publicSiteUrlEnvVar: typeof candidate.publicSiteUrlEnvVar === "string" ? candidate.publicSiteUrlEnvVar.trim() : void 0
  };
}
function normalizeVisualEditingConfig(input, manifestVersion, errorFactory) {
  const fail = (message) => {
    throw errorFactory(message);
  };
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    if (manifestVersion >= 2) {
      fail(
        'Template manifest version 2 requires visualEditing.contractVersion 1 and visualEditing.mode "strict".'
      );
    }
    return {
      contractVersion: 1,
      mode: "legacy"
    };
  }
  const candidate = input;
  if (candidate.contractVersion !== 1) {
    fail("Template visualEditing.contractVersion must be 1.");
  }
  const mode = candidate.mode === "strict" || candidate.mode === "legacy" ? candidate.mode : null;
  if (!mode) {
    return fail('Template visualEditing.mode must be "strict" or "legacy".');
  }
  if (manifestVersion >= 2 && mode !== "strict") {
    fail('Template manifest version 2 requires visualEditing.mode "strict".');
  }
  const controlOnlyPaths = Array.isArray(candidate.controlOnlyPaths) ? candidate.controlOnlyPaths.filter((path) => typeof path === "string").map((path) => path.trim()).filter(Boolean) : [];
  return {
    contractVersion: 1,
    mode,
    controlOnlyPaths: controlOnlyPaths.length > 0 ? controlOnlyPaths : void 0
  };
}

// src/common/template-visual-edit-contract.ts
var MARKER_ATTRIBUTE_TO_KIND = {
  "data-preview-field-path": "field",
  "data-preview-list-path": "list",
  "data-preview-item-path": "item",
  "data-preview-page-key": "page"
};
var MARKER_ATTRIBUTE_PATTERN = /\b(data-preview-(?:field-path|list-path|item-path|page-key))\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*`([\s\S]*?)`\s*\}|\{\s*"([^"]*)"\s*\}|\{\s*'([^']*)'\s*\})/g;
var MARKER_ATTRIBUTE_OCCURRENCE_PATTERN = /\b(data-preview-(?:field-path|list-path|item-path|page-key))\s*=/g;
var PATH_SEGMENT_PATTERN = String.raw`[^.[\]\s]+`;
var CANONICAL_PATH_PATTERN = new RegExp(
  String.raw`^${PATH_SEGMENT_PATTERN}(?:\[(?:\d+|\*)\])*(?:\.${PATH_SEGMENT_PATTERN}(?:\[(?:\d+|\*)\])*)*$`
);
var VOID_HTML_TAGS = /* @__PURE__ */ new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
]);
var IGNORED_HTML_CONTAINERS = /* @__PURE__ */ new Set([
  "head",
  "script",
  "style",
  "noscript",
  "svg",
  "template"
]);
var BROAD_CONTENT_CONTAINERS = /* @__PURE__ */ new Set([
  "html",
  "body",
  "main",
  "header",
  "footer",
  "nav",
  "section",
  "article",
  "aside",
  "form",
  "div",
  "ul",
  "ol",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr"
]);
var PREVIEW_DATA_MESSAGE = "MARKETPLACE_PREVIEW_SITE_DATA";
var PREVIEW_READY_MESSAGE = "MARKETPLACE_PREVIEW_READY";
function enumerateTemplateVisualEditPaths(contentDefaults, editorSchema) {
  const inventory = {
    fieldPatterns: /* @__PURE__ */ new Set(),
    concreteFields: /* @__PURE__ */ new Set(),
    listPatterns: /* @__PURE__ */ new Set(),
    concreteLists: /* @__PURE__ */ new Set(),
    itemPatterns: /* @__PURE__ */ new Set(),
    concreteItems: /* @__PURE__ */ new Set()
  };
  if (contentDefaults) {
    for (const [key, value] of Object.entries(contentDefaults)) {
      walkContentValue(value, key, inventory);
    }
  }
  for (const section of editorSchema?.sections ?? []) {
    walkSchemaNode(section.path, section, inventory);
  }
  return {
    fieldPatterns: [...inventory.fieldPatterns].sort(),
    concreteFields: [...inventory.concreteFields].sort(),
    listPatterns: [...inventory.listPatterns].sort(),
    concreteLists: [...inventory.concreteLists].sort(),
    itemPatterns: [...inventory.itemPatterns].sort(),
    concreteItems: [...inventory.concreteItems].sort()
  };
}
function buildTemplateVisualEditingEmptyContent(contentDefaults, editorSchema) {
  const emptyContent = emptyContentValue(contentDefaults ?? {});
  for (const section of editorSchema?.sections ?? []) {
    applyEmptySchemaNode(emptyContent, section.path, section);
  }
  return emptyContent;
}
function buildTemplateVisualEditingProbeContent(contentDefaults, editorSchema) {
  const probeContent = structuredClone(contentDefaults ?? {});
  for (const section of editorSchema?.sections ?? []) {
    applyProbeSchemaNode(probeContent, section.path, section);
  }
  return fillUnschematizedProbeValues(probeContent, "");
}
function extractTemplateVisualEditMarkers(artifacts) {
  const markers = [];
  const unparseableAttributes = [];
  for (const artifact of artifacts) {
    const parsedOffsets = /* @__PURE__ */ new Set();
    MARKER_ATTRIBUTE_PATTERN.lastIndex = 0;
    for (const match of artifact.content.matchAll(MARKER_ATTRIBUTE_PATTERN)) {
      const attributeName = match[1];
      const rawValue = match[2] ?? match[3] ?? match[4] ?? match[5] ?? match[6] ?? "";
      const offset = match.index ?? 0;
      parsedOffsets.add(offset);
      markers.push({
        kind: MARKER_ATTRIBUTE_TO_KIND[attributeName],
        value: decodeHtmlAttribute(rawValue).trim(),
        filePath: artifact.filePath,
        artifactKind: artifact.kind,
        offset,
        line: lineNumberAt(artifact.content, offset)
      });
    }
    MARKER_ATTRIBUTE_OCCURRENCE_PATTERN.lastIndex = 0;
    for (const match of artifact.content.matchAll(
      MARKER_ATTRIBUTE_OCCURRENCE_PATTERN
    )) {
      const offset = match.index ?? 0;
      if (!parsedOffsets.has(offset)) {
        unparseableAttributes.push(
          `${artifact.filePath}:${lineNumberAt(artifact.content, offset)} ${match[1]} must use a literal string or a JSX template literal.`
        );
      }
    }
  }
  return { markers, unparseableAttributes };
}
function validateTemplateVisualEditingContract(input) {
  const mode = input.manifestVersion >= 2 || input.visualEditing?.mode === "strict" ? "strict" : "legacy";
  const strictFindings = [];
  const warnings = [];
  const inventory = enumerateTemplateVisualEditPaths(
    input.contentDefaults,
    input.editorSchema
  );
  const extraction = extractTemplateVisualEditMarkers(input.artifacts);
  const markers = extraction.markers;
  if (!input.contentDefaults) {
    strictFindings.push(
      'site-data.json must contain a JSON object at "content".'
    );
  }
  if (!input.editorSchema) {
    strictFindings.push(
      "An editor schema could not be derived from site-data.json content."
    );
  }
  validateSchemaSectionUniqueness(input.editorSchema, strictFindings);
  validateSchemaPathUniqueness(input.editorSchema, strictFindings);
  validateStrictSelectOptions(
    input.editorSchema,
    strictFindings,
    input.pages
  );
  validateStrictListBounds(
    input.editorSchema,
    input.contentDefaults,
    strictFindings
  );
  validateStaticMarkerSourceAuthorship(input.artifacts, strictFindings);
  validatePreviewRuntimeCapability(input.artifacts, strictFindings);
  warnings.push(
    ...extraction.unparseableAttributes.map(
      (finding) => `${finding} Exported exact markers may still satisfy strict coverage.`
    )
  );
  const fieldMarkers = collectCanonicalPathMarkers(
    markers,
    "field",
    strictFindings
  );
  const listMarkers = collectCanonicalPathMarkers(
    markers,
    "list",
    strictFindings
  );
  const itemMarkers = collectCanonicalPathMarkers(
    markers,
    "item",
    strictFindings
  );
  const htmlMarkers = markers.filter(
    (marker) => marker.artifactKind === "html"
  );
  const htmlFieldMarkers = collectCanonicalPathMarkers(
    htmlMarkers,
    "field",
    strictFindings
  );
  const htmlListMarkers = collectCanonicalPathMarkers(
    htmlMarkers,
    "list",
    strictFindings
  );
  const htmlItemMarkers = collectCanonicalPathMarkers(
    htmlMarkers,
    "item",
    strictFindings
  );
  const sourceMarkers = markers.filter(
    (marker) => marker.artifactKind === "source"
  );
  const sourceFieldMarkers = collectCanonicalPathMarkers(
    sourceMarkers,
    "field",
    strictFindings
  );
  const sourceListMarkers = collectCanonicalPathMarkers(
    sourceMarkers,
    "list",
    strictFindings
  );
  const sourceItemMarkers = collectCanonicalPathMarkers(
    sourceMarkers,
    "item",
    strictFindings
  );
  const controlOnlyPaths = normalizeControlOnlyPaths(
    input.visualEditing?.controlOnlyPaths ?? [],
    inventory,
    strictFindings
  );
  validateExpectedPathCoverage({
    label: "editable field",
    expectedPatterns: inventory.fieldPatterns,
    concretePaths: inventory.concreteFields,
    htmlMarkerPaths: htmlFieldMarkers,
    sourceMarkerPaths: sourceFieldMarkers,
    controlOnlyPaths,
    findings: strictFindings
  });
  validateExpectedPathCoverage({
    label: "editable list",
    expectedPatterns: inventory.listPatterns,
    concretePaths: inventory.concreteLists,
    htmlMarkerPaths: htmlListMarkers,
    sourceMarkerPaths: sourceListMarkers,
    controlOnlyPaths: [],
    findings: strictFindings
  });
  validateExpectedPathCoverage({
    label: "editable list item",
    expectedPatterns: inventory.itemPatterns,
    concretePaths: inventory.concreteItems,
    htmlMarkerPaths: htmlItemMarkers,
    sourceMarkerPaths: sourceItemMarkers,
    controlOnlyPaths: [],
    findings: strictFindings
  });
  validateUnknownMarkers(
    "field",
    fieldMarkers,
    inventory.fieldPatterns,
    inventory.concreteFields,
    strictFindings
  );
  validateUnknownMarkers(
    "list",
    listMarkers,
    inventory.listPatterns,
    inventory.concreteLists,
    strictFindings
  );
  validateUnknownMarkers(
    "item",
    itemMarkers,
    inventory.itemPatterns,
    inventory.concreteItems,
    strictFindings
  );
  validatePageCoverage(
    input.manifestVersion,
    input.pages ?? [],
    markers,
    input.artifacts,
    strictFindings
  );
  validateRouteOwnedMarkerCoverage({
    manifestVersion: input.manifestVersion,
    pages: input.pages ?? [],
    schema: input.editorSchema,
    markers,
    fieldPaths: uniqueSorted([
      ...inventory.fieldPatterns.filter((path) => !path.includes("[*]")),
      ...inventory.concreteFields
    ]),
    listPaths: uniqueSorted([
      ...inventory.listPatterns.filter((path) => !path.includes("[*]")),
      ...inventory.concreteLists
    ]),
    itemPaths: inventory.concreteItems,
    controlOnlyPaths,
    findings: strictFindings
  });
  const visibleHtmlFindings = auditUnmarkedVisibleHtml(
    input.artifacts,
    input.pages ?? []
  );
  if (mode === "strict") {
    strictFindings.push(...visibleHtmlFindings);
  } else {
    warnings.push(...visibleHtmlFindings);
  }
  const uniqueStrictFindings = uniqueSorted(strictFindings);
  const uniqueWarnings = uniqueSorted(warnings);
  if (mode === "legacy") {
    return {
      mode,
      errors: [],
      warnings: uniqueSorted([
        ...uniqueStrictFindings.map((finding) => `[legacy] ${finding}`),
        ...uniqueWarnings
      ]),
      inventory,
      markers
    };
  }
  return {
    mode,
    errors: uniqueStrictFindings,
    warnings: uniqueWarnings,
    inventory,
    markers
  };
}
function validateTemplateVisualEditingEmptyState(input) {
  const findings = [];
  const warnings = [];
  const inventory = enumerateTemplateVisualEditPaths(
    input.contentDefaults,
    input.editorSchema
  );
  const emptyContent = buildTemplateVisualEditingEmptyContent(
    input.contentDefaults,
    input.editorSchema
  );
  const emptyInventory = enumerateTemplateVisualEditPaths(
    emptyContent,
    input.editorSchema
  );
  const requiredFieldPaths = uniqueSorted([
    ...inventory.fieldPatterns.filter((path) => !path.includes("[*]")),
    ...emptyInventory.concreteFields
  ]);
  const requiredListPaths = uniqueSorted([
    ...inventory.listPatterns.filter((path) => !path.includes("[*]")),
    ...emptyInventory.concreteLists
  ]);
  const requiredItemPaths = emptyInventory.concreteItems;
  const htmlArtifacts = input.artifacts.filter(
    (artifact) => artifact.kind === "html"
  );
  const extraction = extractTemplateVisualEditMarkers(htmlArtifacts);
  const fieldMarkers = collectCanonicalPathMarkers(
    extraction.markers,
    "field",
    findings
  );
  const listMarkers = collectCanonicalPathMarkers(
    extraction.markers,
    "list",
    findings
  );
  const itemMarkers = collectCanonicalPathMarkers(
    extraction.markers,
    "item",
    findings
  );
  const controlOnlyPaths = normalizeControlOnlyPaths(
    input.visualEditing?.controlOnlyPaths ?? [],
    inventory,
    findings
  );
  reportUnexpectedEmptyStateMarkers({
    markerPaths: fieldMarkers,
    expectedPaths: emptyInventory.concreteFields,
    knownPatterns: inventory.fieldPatterns,
    attribute: "field",
    findings
  });
  reportUnexpectedEmptyStateMarkers({
    markerPaths: listMarkers,
    expectedPaths: emptyInventory.concreteLists,
    knownPatterns: inventory.listPatterns,
    attribute: "list",
    findings
  });
  reportUnexpectedEmptyStateMarkers({
    markerPaths: itemMarkers,
    expectedPaths: emptyInventory.concreteItems,
    knownPatterns: inventory.itemPatterns,
    attribute: "item",
    findings
  });
  for (const path of requiredFieldPaths) {
    if (isControlOnly(path, controlOnlyPaths) || fieldMarkers.includes(path)) {
      continue;
    }
    findings.push(
      `Empty-state export removed data-preview-field-path="${path}". Keep the editable target mounted when its value is empty, false, or zero.`
    );
  }
  for (const path of requiredListPaths) {
    if (listMarkers.includes(path)) {
      continue;
    }
    findings.push(
      `Empty-state export removed data-preview-list-path="${path}". Keep the list container mounted when the list has no items.`
    );
  }
  for (const path of requiredItemPaths) {
    if (itemMarkers.includes(path)) {
      continue;
    }
    findings.push(
      `Empty-state export removed data-preview-item-path="${path}" required by minItems/required list validation.`
    );
  }
  validatePageCoverage(
    input.manifestVersion,
    input.pages ?? [],
    extraction.markers,
    htmlArtifacts,
    findings
  );
  validateRouteOwnedMarkerCoverage({
    manifestVersion: input.manifestVersion,
    pages: input.pages ?? [],
    schema: input.editorSchema,
    markers: extraction.markers,
    fieldPaths: requiredFieldPaths,
    listPaths: requiredListPaths,
    itemPaths: requiredItemPaths,
    controlOnlyPaths,
    findings
  });
  warnings.push(...extraction.unparseableAttributes);
  return {
    errors: uniqueSorted(findings),
    warnings: uniqueSorted(warnings),
    requiredFieldPaths,
    requiredListPaths,
    requiredItemPaths
  };
}
function reportUnexpectedEmptyStateMarkers(params) {
  const expected = new Set(params.expectedPaths);
  const known = new Set(params.knownPatterns);
  for (const path of params.markerPaths) {
    if (path.includes("[*]") || expected.has(path) || !known.has(wildcardPath(path))) {
      continue;
    }
    params.findings.push(
      `Empty-state export rendered out-of-range data-preview-${params.attribute}-path="${path}" for a list item that does not exist. Render list items from the actual site-data array instead of fixed indexes or placeholder cards.`
    );
  }
}
function applyProbeSchemaNode(root, path, node) {
  const parts = path.split(".").map((part) => part.trim()).filter(Boolean);
  if (parts.length === 0 || parts.some((part) => part.includes("["))) {
    return;
  }
  let cursor = root;
  for (const part of parts.slice(0, -1)) {
    const existing = cursor[part];
    if (!isPlainObject2(existing)) {
      cursor[part] = {};
    }
    cursor = cursor[part];
  }
  const key = parts.at(-1);
  applyProbeNodeAtKey(cursor, key, node, path);
}
function applyProbeNodeAtKey(container, key, node, path) {
  if (node.type === "list") {
    const items = Array.isArray(container[key]) ? [...container[key]] : [];
    const maximumItems = validListBound(node.maxItems);
    const minimumItems = Math.min(
      maximumItems ?? Number.MAX_SAFE_INTEGER,
      maximumItems === 0 ? 0 : Math.max(1, validListBound(node.minItems) ?? (node.required ? 1 : 0))
    );
    while (items.length < minimumItems) {
      items.push(void 0);
    }
    container[key] = items.map((item, index) => {
      const itemPath = `${path}[${index}]`;
      if (node.itemField) {
        return probePrimitiveValue(
          item,
          node.itemField.type,
          itemPath,
          node.itemField.options
        );
      }
      const objectItem = isPlainObject2(item) ? item : {};
      for (const field of node.fields ?? []) {
        applyProbeNodeAtKey(
          objectItem,
          field.key,
          field,
          appendPath2(itemPath, field.key)
        );
      }
      return objectItem;
    });
    return;
  }
  if (node.type === "object") {
    const objectValue = isPlainObject2(container[key]) ? container[key] : {};
    container[key] = objectValue;
    for (const field of node.fields ?? []) {
      applyProbeNodeAtKey(
        objectValue,
        field.key,
        field,
        appendPath2(path, field.key)
      );
    }
    return;
  }
  container[key] = probePrimitiveValue(
    container[key],
    node.type,
    path,
    node.options
  );
}
function probePrimitiveValue(value, type, path, options) {
  if (type === "number") {
    return typeof value === "number" && Number.isFinite(value) && value !== 0 ? value : 1;
  }
  if (type === "boolean") {
    return value === true ? value : true;
  }
  if (typeof value === "string" && value.trim() && (type !== "select" || !options?.length || options.includes(value))) {
    return value;
  }
  if (type === "select") {
    return options?.[0] ?? probeText(path);
  }
  if (type === "url") {
    return `https://template-validation.example.invalid/${probeSlug(path)}`;
  }
  if (type === "image") {
    return `/template-validation-${probeSlug(path)}.svg`;
  }
  if (type === "email") {
    return "validation@example.invalid";
  }
  if (type === "tel") {
    return "+12025550142";
  }
  return probeText(path);
}
function fillUnschematizedProbeValues(value, path) {
  if (Array.isArray(value)) {
    return value.map(
      (item, index) => fillUnschematizedProbeValues(item, `${path}[${index}]`)
    );
  }
  if (isPlainObject2(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => {
        const childPath = appendPath2(path, key);
        return [key, fillUnschematizedProbeValues(child, childPath)];
      })
    );
  }
  if (typeof value === "string") {
    return value.trim() ? value : inferUnschematizedStringProbe(path);
  }
  if (typeof value === "number") {
    return Number.isFinite(value) && value !== 0 ? value : 1;
  }
  if (typeof value === "boolean") {
    return true;
  }
  if (value === null || value === void 0) {
    return probeText(path);
  }
  return value;
}
function inferUnschematizedStringProbe(path) {
  const normalized = path.toLowerCase();
  if (normalized.includes("email")) {
    return "validation@example.invalid";
  }
  if (normalized.includes("phone") || normalized.includes("mobile") || normalized.includes("whatsapp") || normalized.includes("contactnumber")) {
    return "+12025550142";
  }
  if (normalized.includes("image") || normalized.includes("logo") || normalized.includes("banner") || normalized.includes("thumbnail") || normalized.includes("photo")) {
    return `/template-validation-${probeSlug(path)}.svg`;
  }
  if (normalized.includes("url") || normalized.includes("link")) {
    return `https://template-validation.example.invalid/${probeSlug(path)}`;
  }
  return probeText(path);
}
function probeText(path) {
  return `Validation ${path || "content"}`;
}
function probeSlug(path) {
  return path.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "content";
}
function emptyContentValue(value) {
  if (Array.isArray(value)) {
    return [];
  }
  if (isPlainObject2(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [
        key,
        emptyContentValue(child)
      ])
    );
  }
  if (typeof value === "string") {
    return "";
  }
  if (typeof value === "number") {
    return 0;
  }
  if (typeof value === "boolean") {
    return false;
  }
  return value;
}
function applyEmptySchemaNode(root, path, node) {
  const parts = path.split(".").map((part) => part.trim()).filter(Boolean);
  if (parts.length === 0 || parts.some((part) => part.includes("["))) {
    return;
  }
  let cursor = root;
  for (const part of parts.slice(0, -1)) {
    const existing = cursor[part];
    if (!isPlainObject2(existing)) {
      cursor[part] = {};
    }
    cursor = cursor[part];
  }
  const key = parts.at(-1);
  applyEmptyNodeAtKey(cursor, key, node);
}
function applyEmptyNodeAtKey(container, key, node) {
  if (node.type === "list") {
    const minimumItems = Math.min(
      validListBound(node.maxItems) ?? Number.MAX_SAFE_INTEGER,
      validListBound(node.minItems) ?? (node.required ? 1 : 0)
    );
    container[key] = Array.from(
      { length: minimumItems },
      () => createEmptyListItem(node)
    );
    return;
  }
  if (node.type === "object") {
    const objectValue = isPlainObject2(container[key]) ? container[key] : {};
    container[key] = objectValue;
    for (const field of node.fields ?? []) {
      applyEmptyNodeAtKey(objectValue, field.key, field);
    }
    return;
  }
  container[key] = node.type === "number" ? 0 : node.type === "boolean" ? false : "";
}
function createEmptyListItem(node) {
  if (node.itemField) {
    return node.itemField.type === "number" ? 0 : node.itemField.type === "boolean" ? false : "";
  }
  const item = {};
  for (const field of node.fields ?? []) {
    applyEmptyNodeAtKey(item, field.key, field);
  }
  return item;
}
function walkContentValue(value, path, inventory) {
  if (Array.isArray(value)) {
    const listPattern = wildcardPath(path);
    inventory.listPatterns.add(listPattern);
    inventory.concreteLists.add(path);
    inventory.itemPatterns.add(`${listPattern}[*]`);
    value.forEach((item, index) => {
      const itemPath = `${path}[${index}]`;
      inventory.concreteItems.add(itemPath);
      if (Array.isArray(item) || isPlainObject2(item)) {
        walkContentValue(item, itemPath, inventory);
      } else {
        inventory.fieldPatterns.add(wildcardPath(itemPath));
        inventory.concreteFields.add(itemPath);
      }
    });
    return;
  }
  if (isPlainObject2(value)) {
    for (const [key, childValue] of Object.entries(value)) {
      walkContentValue(childValue, appendPath2(path, key), inventory);
    }
    return;
  }
  inventory.fieldPatterns.add(wildcardPath(path));
  inventory.concreteFields.add(path);
}
function walkSchemaNode(path, node, inventory) {
  if (node.type === "object") {
    for (const field of node.fields ?? []) {
      walkSchemaNode(appendPath2(path, field.key), field, inventory);
    }
    return;
  }
  if (node.type === "list") {
    const listPattern = wildcardPath(path);
    const itemPattern = `${listPattern}[*]`;
    inventory.listPatterns.add(listPattern);
    inventory.itemPatterns.add(itemPattern);
    if (node.itemField) {
      inventory.fieldPatterns.add(itemPattern);
    }
    for (const field of node.fields ?? []) {
      walkSchemaNode(appendPath2(itemPattern, field.key), field, inventory);
    }
    return;
  }
  inventory.fieldPatterns.add(wildcardPath(path));
}
function collectCanonicalPathMarkers(markers, kind, findings) {
  const values = [];
  for (const marker of markers.filter((candidate) => candidate.kind === kind)) {
    const canonical = canonicalizeMarkerPath(marker.value);
    if (!canonical) {
      findings.push(
        `${marker.filePath}:${lineNumberForMarker(marker)} has invalid data-preview-${kind}-path "${marker.value}".`
      );
      continue;
    }
    values.push(canonical);
  }
  return uniqueSorted(values);
}
function normalizeControlOnlyPaths(paths, inventory, findings) {
  const normalized = [];
  for (const path of paths) {
    const canonical = canonicalizeMarkerPath(path);
    if (!canonical) {
      findings.push(`controlOnlyPaths contains invalid path "${path}".`);
      continue;
    }
    const known = [
      ...inventory.fieldPatterns,
      ...inventory.concreteFields
    ].some((expected) => pathsOverlap(canonical, expected));
    if (!known) {
      findings.push(
        `controlOnlyPaths contains unknown editable field path "${canonical}".`
      );
      continue;
    }
    normalized.push(canonical);
  }
  return uniqueSorted(normalized);
}
function validateExpectedPathCoverage(params) {
  for (const expected of params.expectedPatterns) {
    if (isControlOnly(expected, params.controlOnlyPaths)) {
      continue;
    }
    const matchingConcretePaths = params.concretePaths.filter(
      (concrete) => wildcardPath(concrete) === expected
    );
    if (!expected.includes("[*]")) {
      if (!params.htmlMarkerPaths.includes(expected)) {
        params.findings.push(
          `Exported HTML is missing exact data-preview-${markerAttributeFragment(params.label)}="${expected}" for ${params.label}.`
        );
      }
      continue;
    }
    if (!params.sourceMarkerPaths.some(
      (marker) => markerCoversPattern(marker, expected)
    )) {
      params.findings.push(
        `Source is missing dynamic data-preview-${markerAttributeFragment(params.label)} mapping for ${params.label} "${expected}". Use an exact JSX template path such as [\${index}] so newly added and reordered items remain editable.`
      );
    }
    if (matchingConcretePaths.length > 0) {
      continue;
    }
  }
  for (const concrete of params.concretePaths) {
    if (params.expectedPatterns.includes(concrete)) {
      continue;
    }
    if (isControlOnly(concrete, params.controlOnlyPaths) || params.htmlMarkerPaths.includes(concrete)) {
      continue;
    }
    params.findings.push(
      `Exported HTML is missing exact data-preview-${markerAttributeFragment(params.label)}="${concrete}" for concrete ${params.label}.`
    );
  }
}
function validateUnknownMarkers(kind, markerPaths, expectedPatterns, concretePaths, findings) {
  for (const marker of markerPaths) {
    const known = expectedPatterns.some((expected) => pathsOverlap(marker, expected)) || concretePaths.some((expected) => pathsOverlap(marker, expected));
    if (!known) {
      findings.push(
        `data-preview-${kind}-path references unknown path "${marker}".`
      );
    }
  }
}
function validatePageCoverage(manifestVersion, pages, markers, artifacts, findings) {
  const htmlArtifacts = artifacts.filter(
    (artifact) => artifact.kind === "html"
  );
  const pageMarkers = markers.filter(
    (marker) => marker.kind === "page" && marker.artifactKind === "html"
  );
  const pageIds = new Set(pages.map((page) => page.id));
  const seenPageIds = /* @__PURE__ */ new Set();
  const seenPageRoutes = /* @__PURE__ */ new Map();
  if (pages.length === 0) {
    findings.push(
      "Strict visual editing requires at least one manifest pages[] entry."
    );
  }
  for (const page of pages) {
    if (seenPageIds.has(page.id)) {
      findings.push(`Manifest pages[] contains duplicate id "${page.id}".`);
    }
    seenPageIds.add(page.id);
    const route = normalizePageRoute(page.route) ?? (manifestVersion < 2 ? legacyPageRoute(page.id) : null);
    if (!route) {
      findings.push(
        `Manifest page "${page.id}" must declare a canonical route for strict visual editing.`
      );
      continue;
    }
    const existingRoutePage = seenPageRoutes.get(route);
    if (existingRoutePage) {
      findings.push(
        `Manifest pages "${existingRoutePage}" and "${page.id}" use duplicate route "${route}".`
      );
    } else {
      seenPageRoutes.set(route, page.id);
    }
    const routeArtifacts = htmlArtifacts.filter(
      (artifact) => artifactMatchesRoute(artifact.filePath, route)
    );
    if (routeArtifacts.length === 0) {
      findings.push(
        `Manifest page "${page.id}" route "${route}" has no exported HTML file.`
      );
      continue;
    }
    const routeFiles = new Set(
      routeArtifacts.map((artifact) => artifact.filePath)
    );
    const hasPageRoot = pageMarkers.some(
      (marker) => marker.value === page.id && routeFiles.has(marker.filePath)
    );
    if (!hasPageRoot) {
      findings.push(
        `Exported route "${route}" is missing data-preview-page-key="${page.id}".`
      );
    }
  }
  for (const marker of markers.filter(
    (candidate) => candidate.kind === "page"
  )) {
    if (!pageIds.has(marker.value)) {
      findings.push(
        `${marker.filePath}:${lineNumberForMarker(marker)} data-preview-page-key references unknown manifest page "${marker.value}".`
      );
    }
  }
}
function validateRouteOwnedMarkerCoverage(params) {
  const sections = (params.schema?.sections ?? []).map((section) => ({
    section,
    canonicalPath: canonicalizeMarkerPath(section.path)
  })).filter(
    (entry) => Boolean(entry.canonicalPath)
  );
  const pagesById = new Map(params.pages.map((page) => [page.id, page]));
  const validatePaths = (kind, paths) => {
    for (const path of paths) {
      if (kind === "field" && isControlOnly(path, params.controlOnlyPaths)) {
        continue;
      }
      const shopOwner = sections.filter((entry) => pathBelongsToSection(path, entry.canonicalPath)).sort(
        (left, right) => right.canonicalPath.length - left.canonicalPath.length
      )[0];
      if (!shopOwner?.section.pageKey) {
        continue;
      }
      const page = pagesById.get(shopOwner.section.pageKey);
      if (!page) {
        params.findings.push(
          `editorSchema section "${shopOwner.section.path}" assigns ${markerCoverageLabel(kind)} "${path}" to unknown manifest page "${shopOwner.section.pageKey}".`
        );
        continue;
      }
      const route = normalizePageRoute(page.route) ?? (params.manifestVersion < 2 ? legacyPageRoute(page.id) : null);
      if (!route) {
        continue;
      }
      const hasExportedMarker = params.markers.some(
        (marker) => marker.kind === kind && marker.artifactKind === "html" && canonicalizeMarkerPath(marker.value) === path
      );
      if (!hasExportedMarker) {
        continue;
      }
      const renderedOnOwnedRoute = params.markers.some(
        (marker) => marker.kind === kind && marker.artifactKind === "html" && canonicalizeMarkerPath(marker.value) === path && artifactMatchesRoute(marker.filePath, route)
      );
      if (renderedOnOwnedRoute) {
        continue;
      }
      params.findings.push(
        `Page-owned ${markerCoverageLabel(kind)} "${path}" from editorSchema section "${shopOwner.section.path}" must render data-preview-${markerPathAttribute(kind)}="${path}" on manifest page "${page.id}" route "${route}". Shared sections without pageKey may render globally.`
      );
    }
  };
  validatePaths("field", uniqueSorted(params.fieldPaths));
  validatePaths("list", uniqueSorted(params.listPaths));
  validatePaths("item", uniqueSorted(params.itemPaths));
}
function pathBelongsToSection(path, sectionPath) {
  const wildcardedPath = wildcardPath(path);
  const wildcardedSection = wildcardPath(sectionPath);
  return wildcardedPath === wildcardedSection || wildcardedPath.startsWith(`${wildcardedSection}.`) || wildcardedPath.startsWith(`${wildcardedSection}[`);
}
function markerCoverageLabel(kind) {
  if (kind === "field") return "editable field";
  if (kind === "list") return "editable list";
  return "editable list item";
}
function markerPathAttribute(kind) {
  if (kind === "field") return "field-path";
  if (kind === "list") return "list-path";
  return "item-path";
}
function validateStrictSelectOptions(schema, findings, manifestPages = []) {
  const declaredPageIds = new Set(
    manifestPages.map((p) => p.id?.trim()).filter((id) => Boolean(id))
  );
  const checkSelectNode = (path, options) => {
    if (!options?.some(
      (option) => typeof option === "string" && option.trim().length > 0
    )) {
      findings.push(
        `editorSchema select field "${path}" must declare at least one non-empty option for strict visual editing. Add options: ["First option", ...] or change the field type.`
      );
      return;
    }
    if (declaredPageIds.size > 0) {
      const isDestinationField = /(?:destination|action|targetpage|buttonaction|pagekey)/i.test(
        path
      );
      if (isDestinationField) {
        for (const option of options) {
          const opt = typeof option === "string" ? option.trim() : "";
          if (opt && opt !== "none" && opt !== "external" && !declaredPageIds.has(opt)) {
            findings.push(
              `editorSchema select field "${path}" declares destination option "${opt}" which is not in marketplace-template.json pages[]. Declared pages: ${[...declaredPageIds].join(", ")}.`
            );
          }
        }
      }
    }
  };
  const walkNode = (path, node) => {
    if (node.type === "select") {
      checkSelectNode(path, node.options);
      return;
    }
    if (node.type === "object") {
      for (const field of node.fields ?? []) {
        walkNode(appendPath2(path, field.key), field);
      }
      return;
    }
    if (node.type !== "list") {
      return;
    }
    const itemPath = `${wildcardPath(path)}[*]`;
    if (node.itemField?.type === "select") {
      checkSelectNode(itemPath, node.itemField.options);
    }
    for (const field of node.fields ?? []) {
      walkNode(appendPath2(itemPath, field.key), field);
    }
  };
  for (const section of schema?.sections ?? []) {
    walkNode(section.path, section);
  }
}
function validateStrictListBounds(schema, contentDefaults, findings) {
  const walkSchemaNode2 = (path, node) => {
    if (node.type === "object") {
      for (const field of node.fields ?? []) {
        walkSchemaNode2(appendPath2(path, field.key), field);
      }
      return;
    }
    if (node.type !== "list") {
      return;
    }
    const minItems = validListBound(node.minItems);
    const maxItems = validListBound(node.maxItems);
    if (node.minItems !== void 0 && minItems === null) {
      findings.push(
        `editorSchema list "${path}" minItems must be a non-negative safe integer.`
      );
    }
    if (node.maxItems !== void 0 && maxItems === null) {
      findings.push(
        `editorSchema list "${path}" maxItems must be a non-negative safe integer.`
      );
    }
    const effectiveMinimum = minItems ?? (node.required ? 1 : 0);
    if (maxItems !== null && effectiveMinimum > maxItems) {
      findings.push(
        `editorSchema list "${path}" requires at least ${effectiveMinimum} item${effectiveMinimum === 1 ? "" : "s"} but maxItems is ${maxItems}. Increase maxItems or lower minItems/required.`
      );
    }
    const itemPath = `${wildcardPath(path)}[*]`;
    for (const field of node.fields ?? []) {
      walkSchemaNode2(appendPath2(itemPath, field.key), field);
    }
  };
  const walkContentNode = (path, node, value) => {
    if (node.type === "object") {
      const objectValue = isPlainObject2(value) ? value : {};
      for (const field of node.fields ?? []) {
        walkContentNode(
          appendPath2(path, field.key),
          field,
          objectValue[field.key]
        );
      }
      return;
    }
    if (node.type !== "list") {
      return;
    }
    const items = Array.isArray(value) ? value : [];
    const maxItems = validListBound(node.maxItems);
    if (maxItems !== null && items.length > maxItems) {
      findings.push(
        `site-data.json content list "${path}" contains ${items.length} items, exceeding editorSchema maxItems ${maxItems}.`
      );
    }
    for (const [index, item] of items.entries()) {
      const objectItem = isPlainObject2(item) ? item : {};
      for (const field of node.fields ?? []) {
        walkContentNode(
          appendPath2(`${path}[${index}]`, field.key),
          field,
          objectItem[field.key]
        );
      }
    }
  };
  for (const section of schema?.sections ?? []) {
    walkSchemaNode2(section.path, section);
    walkContentNode(
      section.path,
      section,
      readContentValueByPath(contentDefaults ?? {}, section.path)
    );
  }
}
function validListBound(value) {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : null;
}
function readContentValueByPath(content, path) {
  let value = content;
  for (const part of path.split(".").map((candidate) => candidate.trim())) {
    if (!part || !isPlainObject2(value)) {
      return void 0;
    }
    value = value[part];
  }
  return value;
}
function validateStaticMarkerSourceAuthorship(artifacts, findings) {
  const mutationPatterns = [
    /\b(?:setAttribute|setAttributeNS|toggleAttribute)\s*\(\s*['"`]data-preview-static['"`]/m,
    /\.(?:attr|prop)\s*\(\s*['"`]data-preview-static['"`]/m,
    /\bdataset\s*(?:\.\s*previewStatic|\[\s*['"`]previewStatic['"`]\s*\])\s*=/m,
    /\b(?:innerHTML|outerHTML)\s*\+?=[^;]{0,500}data-preview-static/m,
    /\.(?:replace|replaceAll)\s*\([\s\S]{0,500}?data-preview-static/m
  ];
  for (const artifact of artifacts.filter(
    (candidate) => candidate.kind === "source"
  )) {
    const directMutation = mutationPatterns.map((pattern) => pattern.exec(artifact.content)).find((candidate) => Boolean(candidate));
    const staticMarkerOffset = artifact.content.search(/data-preview-static/);
    const writesFilesystemOutput = /\b(?:writeFile|writeFileSync|appendFile|appendFileSync)\s*\(/m.exec(
      artifact.content
    );
    const isNonJsxScript = /\.[cm]?[jt]s$/i.test(artifact.filePath);
    const generatedFileMutation = staticMarkerOffset >= 0 && isNonJsxScript && writesFilesystemOutput;
    if (!directMutation && !generatedFileMutation) {
      continue;
    }
    const offset = directMutation?.index ?? staticMarkerOffset;
    findings.push(
      `${artifact.filePath}:${lineNumberAt(artifact.content, offset)} programmatically injects data-preview-static. Author each intentional static annotation directly on the smallest source element; blanket or post-build annotation bypasses strict editable-content validation.`
    );
  }
}
function validatePreviewRuntimeCapability(artifacts, findings) {
  const sourceArtifacts = artifacts.filter(
    (artifact) => artifact.kind === "source"
  );
  const source = sourceArtifacts.map((artifact) => artifact.content).join("\n");
  const hasDataProtocol = source.includes(PREVIEW_DATA_MESSAGE);
  const hasReadyProtocol = source.includes(PREVIEW_READY_MESSAGE);
  const hasMessageListener = /(?:window|globalThis|self)\s*\.\s*addEventListener\s*\(\s*['"]message['"]/m.test(
    source
  ) || /(?:window|globalThis|self)\s*\.\s*onmessage\s*=/m.test(source);
  const hasReactiveUpdate = /\bset[A-Z_$][\w$]*\s*\(/m.test(source) || /\bdispatch\s*\(/m.test(source) || /\b(?:store|siteDataStore)\s*\.\s*(?:setState|set|update)\s*\(/m.test(
    source
  );
  const hasReactiveDataHandler = sourceArtifacts.some((artifact) => {
    const artifactSource = artifact.content;
    const listensForMessages = /(?:window|globalThis|self)\s*\.\s*addEventListener\s*\(\s*['"]message['"]/m.test(
      artifactSource
    ) || /(?:window|globalThis|self)\s*\.\s*onmessage\s*=/m.test(artifactSource);
    const updatesReactiveData = /\bset[A-Z_$][\w$]*\s*\(/m.test(artifactSource) || /\bdispatch\s*\(/m.test(artifactSource) || /\b(?:store|siteDataStore)\s*\.\s*(?:setState|set|update)\s*\(/m.test(
      artifactSource
    );
    return artifactSource.includes(PREVIEW_DATA_MESSAGE) && listensForMessages && updatesReactiveData;
  });
  const hasContextProvider = /\bcreateContext\s*[<(]/m.test(source) && /(?:\.Provider\b|<[A-Za-z_$][\w$]*Provider\b)/m.test(source) && /\buseContext\s*[<(]/m.test(source);
  const hasReactiveProvider = hasContextProvider || /\buseSyncExternalStore\s*[<(]/m.test(source) || /\bcreate(?:Store|Signal)\s*[<(]/m.test(source) && /\buse[A-Z_$][\w$]*(?:Store|Data)\s*[<(]/m.test(source);
  const emitsReady = sourceArtifacts.some(
    (artifact) => artifact.content.includes(PREVIEW_READY_MESSAGE) && /\bpostMessage\s*\(/m.test(artifact.content)
  );
  if (!hasDataProtocol) {
    findings.push(
      `Preview runtime source must implement the "${PREVIEW_DATA_MESSAGE}" protocol so editor changes replace the rendered site data instead of remaining in a static JSON import.`
    );
  }
  if (!hasReadyProtocol) {
    findings.push(
      `Preview runtime source must implement the "${PREVIEW_READY_MESSAGE}" protocol so the editor can wait for a live preview before sending data.`
    );
  }
  if (!hasMessageListener || !hasReactiveUpdate || !hasReactiveDataHandler) {
    findings.push(
      `Preview runtime source must handle "${PREVIEW_DATA_MESSAGE}" and apply its payload through a reactive state setter, reducer, or store update in the same live-data module.`
    );
  }
  if (!hasReactiveProvider) {
    findings.push(
      "Preview runtime source must expose live site data through a recognizable reactive provider/hook (for example createContext + Provider + useContext, useSyncExternalStore, or a reactive store hook). Static site-data.json imports alone cannot be certified."
    );
  }
  if (!emitsReady) {
    findings.push(
      `Preview runtime source must call postMessage with "${PREVIEW_READY_MESSAGE}" after its live-data listener is ready.`
    );
  }
}
function auditUnmarkedVisibleHtml(artifacts, pages) {
  const warnings = [];
  for (const artifact of artifacts.filter(
    (candidate) => candidate.kind === "html" && !isUnmanifestedFrameworkErrorDocument(candidate.filePath, pages)
  )) {
    warnings.push(...auditHtmlArtifact(artifact));
  }
  return warnings;
}
function isUnmanifestedFrameworkErrorDocument(filePath, pages) {
  const normalizedFile = filePath.replace(/\\/g, "/").replace(/^\/+/, "");
  const frameworkErrorDocument = /^(?:404|500|_error|_not-found)(?:\/index)?\.html$/i.test(normalizedFile);
  if (!frameworkErrorDocument) {
    return false;
  }
  return !pages.some((page) => {
    const route = normalizePageRoute(page.route);
    return route ? artifactMatchesRoute(normalizedFile, route) : false;
  });
}
function auditHtmlArtifact(artifact) {
  const findings = [];
  const stack = [];
  const tokens = artifact.content.matchAll(
    /<!--[\s\S]*?-->|<![^>]*>|<\/?[^>]+>|[^<]+/g
  );
  for (const tokenMatch of tokens) {
    const token = tokenMatch[0];
    const offset = tokenMatch.index ?? 0;
    const parent = stack.at(-1);
    if (token.startsWith("<!--") || token.startsWith("<!")) {
      continue;
    }
    if (token.startsWith("</")) {
      const closingTag = token.slice(2, -1).trim().split(/\s+/)[0]?.toLowerCase();
      const matchingIndex = stack.map((entry) => entry.tag).lastIndexOf(closingTag);
      if (matchingIndex >= 0) {
        findings.push(...auditFieldMarkerScope(artifact, stack[matchingIndex]));
        stack.splice(matchingIndex);
      }
      continue;
    }
    if (token.startsWith("<")) {
      const tagMatch = token.match(/^<\s*([a-zA-Z0-9:-]+)/);
      if (!tagMatch) {
        continue;
      }
      const tag = tagMatch[1].toLowerCase();
      const hasFieldMarker = /\bdata-preview-field-path\s*=/.test(token);
      const hasListMarker = /\bdata-preview-list-path\s*=/.test(token);
      const hasItemMarker = /\bdata-preview-item-path\s*=/.test(token);
      const hasEditableMarker = hasFieldMarker || hasListMarker || hasItemMarker;
      if (hasFieldMarker) {
        for (const ancestor of stack) {
          if (ancestor.ownsFieldMarker) {
            ancestor.hasNestedFieldMarker = true;
          }
        }
      }
      const staticMatch = token.match(
        /\bdata-preview-static\s*=\s*(?:"([^"]*)"|'([^']*)')/
      );
      const hasStaticMarker = Boolean(staticMatch);
      if (hasStaticMarker && !(staticMatch?.[1] ?? staticMatch?.[2] ?? "").trim()) {
        findings.push(
          `${artifact.filePath}:${lineNumberAt(artifact.content, offset)} data-preview-static requires a reason.`
        );
      }
      if (hasEditableMarker && (hasStaticMarker || parent?.staticCovered)) {
        findings.push(
          `${artifact.filePath}:${lineNumberAt(artifact.content, offset)} data-preview field/list/item markers cannot be on or inside data-preview-static. The visual editor intentionally ignores targets beneath a static ancestor.`
        );
      }
      if (hasFieldMarker && BROAD_CONTENT_CONTAINERS.has(tag)) {
        findings.push(
          `${artifact.filePath}:${lineNumberAt(artifact.content, offset)} data-preview-field-path cannot be placed on broad <${tag}> content containers. Put the marker on the exact visible text, media, link, or control that the field edits.`
        );
      }
      if (hasStaticMarker && BROAD_CONTENT_CONTAINERS.has(tag)) {
        findings.push(
          `${artifact.filePath}:${lineNumberAt(artifact.content, offset)} data-preview-static cannot cover a broad <${tag}> content container. Mark only the smallest genuinely non-editable element.`
        );
      }
      const hidden = Boolean(parent?.hidden) || isHiddenHtmlElement(token, tag);
      if (hasEditableMarker && hidden) {
        findings.push(
          `${artifact.filePath}:${lineNumberAt(artifact.content, offset)} data-preview field/list/item marker is hidden. Strict visual-edit targets must remain visible and clickable in the exported page.`
        );
      }
      const fieldPath = token.match(/\bdata-preview-field-path\s*=\s*(?:"([^"]*)"|'([^']*)')/)?.slice(1).find(Boolean) ?? null;
      const ownItemPath = token.match(/\bdata-preview-item-path\s*=\s*(?:"([^"]*)"|'([^']*)')/)?.slice(1).find(Boolean) ?? null;
      if (ownItemPath && parent?.itemPath && !isFieldOwnedByRepeatedItem(ownItemPath, parent.itemPath)) {
        findings.push(
          `${artifact.filePath}:${lineNumberAt(artifact.content, offset)} repeated item "${ownItemPath}" is nested inside unrelated item "${parent.itemPath}". One visual card must be one object-list item; do not couple parallel arrays by index.`
        );
      }
      const itemPath = ownItemPath ?? parent?.itemPath ?? null;
      if (fieldPath && itemPath && /\[\d+\]/.test(fieldPath) && !isFieldOwnedByRepeatedItem(fieldPath, itemPath)) {
        findings.push(
          `${artifact.filePath}:${lineNumberAt(artifact.content, offset)} repeated field "${fieldPath}" is rendered inside item "${itemPath}" but belongs to a different list. Model one visual card as one object-list item instead of coupling parallel arrays by index.`
        );
      }
      const context = {
        tag,
        ignored: Boolean(parent?.ignored) || IGNORED_HTML_CONTAINERS.has(tag),
        hidden,
        fieldCovered: Boolean(parent?.fieldCovered) || hasFieldMarker,
        staticCovered: Boolean(parent?.staticCovered) || hasStaticMarker,
        ownsFieldMarker: hasFieldMarker,
        hasNestedFieldMarker: false,
        fieldPath,
        itemPath,
        shopAttributeValues: collectShopSensitiveAttributeValues(
          token,
          tag
        ),
        visibleTextParts: [],
        offset
      };
      if (!context.ignored && !context.fieldCovered && !context.staticCovered) {
        const sensitiveFindings = auditSensitiveAttributes(
          artifact,
          token,
          tag,
          offset
        );
        findings.push(...sensitiveFindings);
        if (tag === "img" && !context.hidden && sensitiveFindings.length === 0) {
          findings.push(
            `${artifact.filePath}:${lineNumberAt(artifact.content, offset)} rendered <img> is not covered by data-preview-field-path or data-preview-static. Bind business media to an exact image field, or mark an intentional fixed/decorative image static with a reason.`
          );
        }
      }
      if (!VOID_HTML_TAGS.has(tag) && !/\/\s*>$/.test(token)) {
        stack.push(context);
      }
      continue;
    }
    const visibleText = normalizeVisibleText(token);
    if (isMeaningfulVisibleText(visibleText)) {
      for (const ancestor of stack) {
        if (ancestor.ownsFieldMarker) {
          ancestor.visibleTextParts.push(visibleText);
        }
      }
    }
    if (parent?.ignored || parent?.fieldCovered || parent?.staticCovered) {
      continue;
    }
    if (isMeaningfulVisibleText(visibleText)) {
      findings.push(
        `${artifact.filePath}:${lineNumberAt(artifact.content, offset)} visible text "${truncate(visibleText, 72)}" is not covered by data-preview-field-path or data-preview-static.`
      );
    }
  }
  return findings;
}
function isFieldOwnedByRepeatedItem(fieldPath, itemPath) {
  const normalizedField = decodeHtmlAttribute(fieldPath).trim();
  const normalizedItem = decodeHtmlAttribute(itemPath).trim();
  return normalizedField === normalizedItem || normalizedField.startsWith(`${normalizedItem}.`) || normalizedField.startsWith(`${normalizedItem}[`);
}
function auditFieldMarkerScope(artifact, entry) {
  if (!entry.ownsFieldMarker || entry.hasNestedFieldMarker || entry.shopAttributeValues.length === 0) {
    return [];
  }
  const visibleText = normalizeVisibleText(entry.visibleTextParts.join(" "));
  if (!isMeaningfulVisibleText(visibleText) || entry.shopAttributeValues.some(
    (value) => attributeValueMatchesVisibleText(value, visibleText)
  )) {
    return [];
  }
  return [
    `${artifact.filePath}:${lineNumberAt(artifact.content, entry.offset)} data-preview-field-path="${entry.fieldPath ?? ""}" cannot cover both <${entry.tag}> action/media attributes and different visible text "${truncate(visibleText, 72)}". Put the action/media marker on the element and the label marker on an exact nested text element.`
  ];
}
function collectShopSensitiveAttributeValues(token, tag) {
  return [
    ...token.matchAll(/\b(href|src|poster)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)
  ].map((attribute) => ({
    name: attribute[1].toLowerCase(),
    value: decodeHtmlAttribute(attribute[2] ?? attribute[3] ?? "").trim()
  })).filter(({ name, value }) => isShopSensitiveAttribute(tag, name, value)).map(({ value }) => value);
}
function attributeValueMatchesVisibleText(value, visibleText) {
  const normalizeComparable = (candidate) => decodeHtmlAttribute(candidate).replace(/^(?:mailto:|tel:|sms:|https?:\/\/)/i, "").replace(/^www\./i, "").replace(/\/+$/g, "").replace(/\s+/g, "").toLowerCase();
  return normalizeComparable(value) === normalizeComparable(visibleText);
}
function auditSensitiveAttributes(artifact, token, tag, offset) {
  const findings = [];
  const attributes = [
    ...token.matchAll(/\b(href|src|poster)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)
  ];
  for (const attribute of attributes) {
    const name = attribute[1].toLowerCase();
    const value = decodeHtmlAttribute(
      attribute[2] ?? attribute[3] ?? ""
    ).trim();
    if (!isShopSensitiveAttribute(tag, name, value)) {
      continue;
    }
    findings.push(
      `${artifact.filePath}:${lineNumberAt(artifact.content, offset)} ${tag}[${name}="${truncate(value, 72)}"] is not covered by data-preview-field-path or data-preview-static.`
    );
  }
  const visibleTextAttributes = [
    ...token.matchAll(
      /\b(placeholder|alt|title|aria-label|value)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi
    )
  ];
  const inputTypeMatch = token.match(/\btype\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const inputType = (inputTypeMatch?.[1] ?? inputTypeMatch?.[2] ?? "").toLowerCase();
  for (const attribute of visibleTextAttributes) {
    const name = attribute[1].toLowerCase();
    const value = normalizeVisibleText(attribute[2] ?? attribute[3] ?? "");
    const relevant = name === "aria-label" || name === "title" || name === "alt" && tag === "img" || name === "placeholder" && ["input", "textarea"].includes(tag) || name === "value" && ["input", "button"].includes(tag) && !["hidden", "checkbox", "radio"].includes(inputType);
    if (!relevant || !isMeaningfulVisibleText(value)) {
      continue;
    }
    findings.push(
      `${artifact.filePath}:${lineNumberAt(artifact.content, offset)} ${tag}[${name}="${truncate(value, 72)}"] is not covered by data-preview-field-path or data-preview-static.`
    );
  }
  const style = token.match(/\bstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  if (style && /(?:background|background-image)\s*:[^;]*url\(/i.test(
    style[1] ?? style[2] ?? ""
  )) {
    findings.push(
      `${artifact.filePath}:${lineNumberAt(artifact.content, offset)} background image is not covered by data-preview-field-path or data-preview-static.`
    );
  }
  return findings;
}
function isHiddenHtmlElement(token, tag) {
  if (/\bhidden(?:\s|=|\/?>)/i.test(token) || /\baria-hidden\s*=\s*(?:"true"|'true')/i.test(token)) {
    return true;
  }
  if (tag === "input") {
    const inputType = token.match(/\btype\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    if ((inputType?.[1] ?? inputType?.[2] ?? "").trim().toLowerCase() === "hidden") {
      return true;
    }
  }
  const style = token.match(/\bstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const styleValue = style?.[1] ?? style?.[2] ?? "";
  return /\bdisplay\s*:\s*none\b/i.test(styleValue) || /\bvisibility\s*:\s*hidden\b/i.test(styleValue);
}
function validateSchemaSectionUniqueness(schema, findings) {
  const seenIds = /* @__PURE__ */ new Set();
  const seenPaths = /* @__PURE__ */ new Set();
  for (const section of schema?.sections ?? []) {
    if (seenIds.has(section.id)) {
      findings.push(
        `editorSchema.sections contains duplicate id "${section.id}".`
      );
    }
    if (seenPaths.has(section.path)) {
      findings.push(
        `editorSchema.sections contains duplicate path "${section.path}".`
      );
    }
    seenIds.add(section.id);
    seenPaths.add(section.path);
  }
}
function validateSchemaPathUniqueness(schema, findings) {
  for (const duplicate of findDuplicateTemplateEditorPaths(schema)) {
    const kind = duplicate.firstKind === duplicate.duplicateKind ? duplicate.firstKind : "field/list";
    findings.push(
      `editorSchema declares duplicate editable ${kind} path "${duplicate.path}" in sections "${duplicate.firstSectionId}" and "${duplicate.duplicateSectionId}". Each editable path must be owned by exactly one section.`
    );
  }
}
function isShopSensitiveAttribute(tag, name, value) {
  if (!value || value.startsWith("data:") || value.startsWith("blob:") || value.includes("/_next/") || value.includes("${")) {
    return false;
  }
  if (name === "href") {
    return tag === "a" && !/^(?:javascript:|data:|blob:)/i.test(value);
  }
  return name === "src" && ["img", "video", "source"].includes(tag) || name === "poster" && tag === "video";
}
function normalizeVisibleText(value) {
  return decodeHtmlAttribute(value).replace(/\s+/g, " ").trim();
}
function isMeaningfulVisibleText(value) {
  if (value.length <= 2 || !new RegExp("\\p{L}", "u").test(value)) {
    return false;
  }
  return !/^(?:true|false|null|undefined)$/i.test(value);
}
function markerAttributeFragment(label) {
  if (label === "editable field") return "field-path";
  if (label === "editable list") return "list-path";
  return "item-path";
}
function markerCoversPattern(marker, expectedPattern) {
  if (!expectedPattern.includes("[*]")) {
    return marker === expectedPattern;
  }
  return marker.includes("[*]") && marker === expectedPattern;
}
function pathsOverlap(left, right) {
  return wildcardPath(left) === wildcardPath(right);
}
function isControlOnly(path, controlOnlyPaths) {
  return controlOnlyPaths.some(
    (controlPath) => controlPath.includes("[*]") ? wildcardPath(path) === controlPath : path === controlPath
  );
}
function canonicalizeMarkerPath(value) {
  const normalized = value.trim().replace(/\[\s*\$\{[^}]+\}\s*\]/g, "[*]").replace(/\[\s+/g, "[").replace(/\s+\]/g, "]");
  return CANONICAL_PATH_PATTERN.test(normalized) ? normalized : null;
}
function wildcardPath(path) {
  return path.replace(/\[\d+\]/g, "[*]");
}
function appendPath2(basePath, key) {
  return basePath ? `${basePath}.${key}` : key;
}
function normalizePageRoute(route) {
  if (!route) {
    return null;
  }
  const trimmed = route.trim();
  if (!trimmed.startsWith("/") || trimmed.includes("?") || trimmed.includes("#") || trimmed.includes("\\") || trimmed.includes("..")) {
    return null;
  }
  if (trimmed === "/") {
    return trimmed;
  }
  return trimmed.replace(/\/+$/, "");
}
function legacyPageRoute(pageId) {
  return pageId === "home" ? "/" : `/${pageId}`;
}
function artifactMatchesRoute(filePath, route) {
  const normalizedFile = filePath.replace(/\\/g, "/").replace(/^\/+/, "");
  if (route === "/") {
    return normalizedFile === "index.html";
  }
  const routePath = route.replace(/^\/+/, "");
  return normalizedFile === `${routePath}.html` || normalizedFile === `${routePath}/index.html`;
}
function isPlainObject2(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
function decodeHtmlAttribute(value) {
  return value.replace(/&quot;/gi, '"').replace(/&#39;|&#x27;/gi, "'").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&amp;/gi, "&").replace(/&nbsp;/gi, " ");
}
function lineNumberForMarker(marker) {
  return marker.line;
}
function lineNumberAt(content, offset) {
  let line = 1;
  for (let index = 0; index < offset; index += 1) {
    if (content.charCodeAt(index) === 10) {
      line += 1;
    }
  }
  return line;
}
function uniqueSorted(values) {
  return [...new Set(values)].sort();
}
function truncate(value, maxLength) {
  return value.length <= maxLength ? value : `${value.slice(0, Math.max(0, maxLength - 1))}\u2026`;
}

// src/sites/universal-page-selection.ts
function getTemplateValidationSelectedPages(pages) {
  const selected = pages.filter((page, index) => page.required === true || index === 0).map((page) => page.id);
  return selected.length > 0 ? selected : pages.slice(0, 1).map((page) => page.id);
}
function isRecord(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
function normalizeRoute(value, pageId, isFirstPage) {
  const route = value.trim().split(/[?#]/, 1)[0];
  if (route === "/" || route === "") return isFirstPage ? "/" : `/${pageId}`;
  if (/^[a-z][a-z0-9+.-]*:/i.test(route) || route.startsWith("//")) {
    return isFirstPage ? "/" : `/${pageId}`;
  }
  return `/${route.replace(/^\/+|\/+$/g, "")}`;
}
function normalizeTemplatePageDefinitions(manifest, fallbackPageIds = []) {
  const manifestPages = isRecord(manifest) && Array.isArray(manifest.pages) ? manifest.pages : [];
  const definitions = manifestPages.flatMap((page, index) => {
    if (!isRecord(page) || typeof page.id !== "string" || !page.id.trim()) {
      return [];
    }
    const id = page.id.trim();
    const label = typeof page.label === "string" && page.label.trim() ? page.label.trim() : id.replace(/_/g, " ");
    return [
      {
        id,
        label,
        route: normalizeRoute(
          typeof page.route === "string" ? page.route : "",
          id,
          index === 0
        )
      }
    ];
  });
  if (definitions.length > 0) return definitions;
  const fallback = fallbackPageIds.map((id) => id.trim()).filter(Boolean).map((id, index) => ({
    id,
    label: id.replace(/_/g, " "),
    route: index === 0 ? "/" : `/${id}`
  }));
  return fallback;
}
function findLinksToUnselectedPages(input) {
  const selected = new Set(input.selectedPages);
  const disabled = input.pageDefinitions.filter(
    (page) => !selected.has(page.id)
  );
  const findings = [];
  for (const match of input.html.matchAll(
    /<[a-z][^>]*\b(?:href|formaction|data-href|data-route|data-url)\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>/gi
  )) {
    const rawHref = match[1] ?? match[2] ?? "";
    if (!rawHref.trim() || rawHref.trim().startsWith("#") || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(rawHref.trim())) {
      continue;
    }
    const href = rawHref.split(/[?#]/, 1)[0];
    const normalizedBasePath = input.basePath?.replace(/\/+$/g, "") || "";
    const withoutBase = normalizedBasePath && (href === normalizedBasePath || href.startsWith(`${normalizedBasePath}/`)) ? href.slice(normalizedBasePath.length) || "/" : href;
    const normalized = `/${withoutBase.replace(/\/index\.html$/i, "/").replace(/\.html$/i, "").replace(/^\.\//, "").replace(/^\/+|\/+$/g, "")}`;
    const path = normalized === "/" ? "/" : normalized;
    const page = disabled.find((candidate) => {
      const route = candidate.route === "/" ? "/" : `/${candidate.route.replace(/^\/+|\/+$/g, "")}`;
      return route === "/" ? path === "/" : path === route || path.startsWith(`${route}/`);
    });
    if (page) findings.push({ pageId: page.id, route: page.route, href });
  }
  return findings;
}

// scripts/template-preflight.ts
var CLI_NAME = "marketplace-template-validator";
var CLI_VERSION = "1.0.0";
var MANIFEST_FILE_NAME = "marketplace-template.json";
var MAX_SOURCE_FILES = 2500;
var MAX_SOURCE_BYTES = 12 * 1024 * 1024;
var VALIDATION_BASE_PATH = "/template-validation";
var Reporter = class {
  constructor(options, startedAt) {
    this.options = options;
    this.report = {
      validator: CLI_NAME,
      version: CLI_VERSION,
      command: options.command,
      input: (0, import_node_path.resolve)(options.inputPath),
      status: "passed",
      startedAt: startedAt.toISOString(),
      durationMs: 0,
      steps: [],
      warnings: []
    };
  }
  options;
  report;
  async step(name, action, detail) {
    const started = Date.now();
    if (!this.options.json) process.stdout.write(`\u2192 ${name}
`);
    try {
      const value = await action();
      this.report.steps.push({
        name,
        status: "passed",
        durationMs: Date.now() - started,
        ...detail ? { detail } : {}
      });
      if (!this.options.json) process.stdout.write(`  \u2713 ${name}
`);
      return value;
    } catch (error) {
      this.report.steps.push({
        name,
        status: "failed",
        durationMs: Date.now() - started,
        detail: getErrorMessage(error)
      });
      throw error;
    }
  }
  skip(name, detail) {
    this.report.steps.push({
      name,
      status: "skipped",
      durationMs: 0,
      detail
    });
    this.warn(detail);
  }
  warn(message) {
    if (!this.report.warnings.includes(message)) {
      this.report.warnings.push(message);
    }
    if (!this.options.json) process.stdout.write(`  ! ${message}
`);
  }
  finish(startedAt, error) {
    this.report.durationMs = Date.now() - startedAt.getTime();
    if (error) {
      this.report.status = "failed";
      this.report.error = getErrorMessage(error);
    }
  }
  print() {
    if (this.options.json) {
      process.stdout.write(`${JSON.stringify(this.report, null, 2)}
`);
      return;
    }
    if (this.report.status === "passed") {
      process.stdout.write(
        `
Template preflight PASSED in ${formatDuration(this.report.durationMs)}.
`
      );
      if (this.report.output) {
        process.stdout.write(`Upload-ready ZIP: ${this.report.output}
`);
      }
      return;
    }
    process.stderr.write(
      `
Template preflight FAILED.
${this.report.error ?? "Unknown validation error."}
`
    );
  }
};
async function runTemplatePreflight(argv = process.argv.slice(2)) {
  let options;
  try {
    options = parseArguments(argv);
  } catch (error) {
    const message = getErrorMessage(error);
    if (argv.includes("--json")) {
      process.stdout.write(
        `${JSON.stringify(
          {
            validator: CLI_NAME,
            version: CLI_VERSION,
            status: "failed",
            error: message
          },
          null,
          2
        )}
`
      );
    } else {
      process.stderr.write(`${message}
Run "${CLI_NAME} --help" for usage.
`);
    }
    return 1;
  }
  if (!options) return 0;
  const startedAt = /* @__PURE__ */ new Date();
  const reporter = new Reporter(options, startedAt);
  const tempRoot = await (0, import_promises.mkdtemp)((0, import_node_path.join)((0, import_node_os.tmpdir)(), "marketplace-preflight-"));
  try {
    if (options.command === "package") {
      const outputPath = (0, import_node_path.resolve)(
        options.outputPath ?? (0, import_node_path.join)((0, import_node_path.dirname)((0, import_node_path.resolve)(options.inputPath)), "marketplace-template.zip")
      );
      await ensurePackageDestination(outputPath, options.force);
      const stagedArchivePath = (0, import_node_path.join)(tempRoot, "marketplace-template.zip");
      const packageResult = await reporter.step(
        "Create clean source package",
        () => createSourceOnlyArchive(
          (0, import_node_path.resolve)(options.inputPath),
          stagedArchivePath
        )
      );
      const archiveBuffer = await (0, import_promises.readFile)(stagedArchivePath);
      await reporter.step("Check final ZIP policy", () => {
        assertCleanArchive(archiveBuffer);
      });
      const sourceDir = await extractArchive(
        archiveBuffer,
        (0, import_node_path.join)(tempRoot, "validated-source")
      );
      await validateWorkspace(sourceDir, options, reporter);
      await publishValidatedArchive(
        stagedArchivePath,
        outputPath,
        options.force
      );
      reporter.report.output = outputPath;
      reporter.report.steps.push({
        name: "Publish validated ZIP",
        status: "passed",
        durationMs: 0,
        detail: `${packageResult.files} files, ${formatBytes(packageResult.bytes)}, ${packageResult.excluded} generated or private entries excluded`
      });
    } else {
      const prepared = await prepareValidationWorkspace(
        (0, import_node_path.resolve)(options.inputPath),
        tempRoot,
        options,
        reporter
      );
      if (prepared.archiveBuffer) {
        await reporter.step("Check ZIP policy", () => {
          assertCleanArchive(prepared.archiveBuffer);
        });
      }
      await validateWorkspace(prepared.sourceDir, options, reporter);
    }
    reporter.finish(startedAt);
    reporter.print();
    return 0;
  } catch (error) {
    reporter.finish(startedAt, error);
    reporter.print();
    return 1;
  } finally {
    await (0, import_promises.rm)(tempRoot, { recursive: true, force: true }).catch(() => void 0);
  }
}
async function prepareValidationWorkspace(inputPath, tempRoot, options, reporter) {
  let inputStat;
  try {
    inputStat = await (0, import_promises.stat)(inputPath);
  } catch {
    throw new Error(`Template path does not exist: ${inputPath}`);
  }
  if (inputStat.isFile()) {
    if ((0, import_node_path.extname)(inputPath).toLowerCase() !== ".zip") {
      throw new Error("Template input file must be a .zip archive.");
    }
    if (options.skipBuild || options.skipInstall) {
      throw new Error(
        "--skip-build and --skip-install can only be used with a working source directory, not a ZIP archive."
      );
    }
    const archiveBuffer2 = await (0, import_promises.readFile)(inputPath);
    const sourceDir2 = await extractArchive(
      archiveBuffer2,
      (0, import_node_path.join)(tempRoot, "uploaded-source")
    );
    return { sourceDir: sourceDir2, archiveBuffer: archiveBuffer2 };
  }
  if (!inputStat.isDirectory()) {
    throw new Error(
      "Template input must be a source directory or .zip archive."
    );
  }
  if (options.skipBuild || options.skipInstall) {
    reporter.warn(
      "Skip flags validate the working directory in place and are diagnostic only; they do not prove that a clean ZIP is upload-ready."
    );
    return { sourceDir: inputPath, archiveBuffer: null };
  }
  const stagedArchivePath = (0, import_node_path.join)(tempRoot, "source-snapshot.zip");
  const packageResult = await reporter.step(
    "Prepare isolated source-only snapshot",
    () => createSourceOnlyArchive(inputPath, stagedArchivePath)
  );
  const archiveBuffer = await (0, import_promises.readFile)(stagedArchivePath);
  assertCleanArchive(archiveBuffer);
  const sourceDir = await extractArchive(
    archiveBuffer,
    (0, import_node_path.join)(tempRoot, "source-snapshot")
  );
  return { sourceDir, archiveBuffer, packageResult };
}
async function validateWorkspace(sourceDir, options, reporter) {
  const manifest = await reporter.step(
    "Validate manifest",
    () => readManifest(sourceDir)
  );
  if (manifest.version < 2) {
    throw new Error(
      'New template package uploads require marketplace-template.json version 2 with visualEditing.contractVersion 1 and visualEditing.mode "strict".'
    );
  }
  await reporter.step("Check required package files", async () => {
    await (0, import_promises.access)((0, import_node_path.join)(sourceDir, "package.json")).catch(() => {
      throw new Error(
        "Template package must contain package.json at ZIP root."
      );
    });
  });
  const { contentDefaults, originalSiteData, siteDataPath } = await reporter.step(
    "Validate site data",
    () => readTemplateContentDefaults(sourceDir, manifest)
  );
  const editorSchema = finalizeEditorSchema(manifest, contentDefaults);
  const selectedPages = getTemplateValidationSelectedPages(
    manifest.pages ?? []
  );
  try {
    if (options.skipInstall) {
      reporter.skip(
        "Install dependencies",
        "Dependency installation was skipped by --skip-install."
      );
    } else {
      const installCommand = manifest.installCommand?.trim() || "npm install";
      await reporter.step(
        "Install dependencies",
        () => runCommand(installCommand, sourceDir, {}, options.json)
      );
    }
    const probeContent = buildTemplateVisualEditingProbeContent(
      contentDefaults,
      editorSchema
    );
    await writeFixture(siteDataPath, probeContent, selectedPages);
    await buildOrReuseExport(
      sourceDir,
      manifest,
      options,
      reporter,
      "Build probe-content fixture"
    );
    const probeArtifacts = await readArtifacts(
      sourceDir,
      manifest.outputDirectory?.trim() || "out"
    );
    await reporter.step("Validate probe-content contract", () => {
      const result = validateTemplateVisualEditingContract({
        manifestVersion: manifest.version,
        visualEditing: manifest.visualEditing,
        pages: manifest.pages,
        contentDefaults: probeContent,
        editorSchema,
        artifacts: probeArtifacts
      });
      const pageDefinitions = normalizeTemplatePageDefinitions(
        { pages: manifest.pages },
        manifest.pages?.map((page) => page.id) ?? []
      );
      const selectedPageFiles = new Set(
        result.markers.filter(
          (marker) => marker.kind === "page" && marker.artifactKind === "html" && selectedPages.includes(marker.value)
        ).map((marker) => marker.filePath)
      );
      result.errors.push(
        ...new Set(
          probeArtifacts.filter(
            (artifact) => artifact.kind === "html" && selectedPageFiles.has(artifact.filePath)
          ).flatMap(
            (artifact) => findLinksToUnselectedPages({
              html: artifact.content,
              pageDefinitions,
              selectedPages,
              basePath: VALIDATION_BASE_PATH
            }).map(
              (finding) => `${artifact.filePath} still renders href="${finding.href}" for unselected page "${finding.pageId}". Filter every header, hero, body, card, and footer link with requirements.requiredPages.`
            )
          )
        )
      );
      for (const warning of result.warnings) reporter.warn(warning);
      assertContractPassed(
        "Template visual-editing contract validation failed.",
        result.errors
      );
    });
    const emptyContent = buildTemplateVisualEditingEmptyContent(
      contentDefaults,
      editorSchema
    );
    await writeFixture(siteDataPath, emptyContent);
    await buildOrReuseExport(
      sourceDir,
      manifest,
      options,
      reporter,
      "Build empty-state fixture"
    );
    const emptyArtifacts = await readArtifacts(
      sourceDir,
      manifest.outputDirectory?.trim() || "out"
    );
    await reporter.step("Validate empty-state contract", () => {
      const result = validateTemplateVisualEditingEmptyState({
        manifestVersion: manifest.version,
        visualEditing: manifest.visualEditing,
        pages: manifest.pages,
        contentDefaults,
        editorSchema,
        artifacts: emptyArtifacts
      });
      for (const warning of result.warnings) reporter.warn(warning);
      assertContractPassed(
        "Template strict empty-state visual-editing validation failed.",
        result.errors
      );
    });
  } finally {
    await (0, import_promises.writeFile)(siteDataPath, originalSiteData, "utf8").catch(
      () => void 0
    );
  }
}
async function buildOrReuseExport(sourceDir, manifest, options, reporter, stepName) {
  if (options.skipBuild) {
    reporter.skip(stepName, `${stepName} was skipped by --skip-build.`);
    const outputPath = resolveWithin(
      sourceDir,
      manifest.outputDirectory?.trim() || "out"
    );
    await (0, import_promises.access)(outputPath).catch(() => {
      throw new Error(
        `Cannot use --skip-build because output directory "${manifest.outputDirectory?.trim() || "out"}" does not exist.`
      );
    });
    return;
  }
  await reporter.step(stepName, async () => {
    const outputDirectory = manifest.outputDirectory?.trim() || "out";
    await clearGeneratedBuildArtifacts(sourceDir, outputDirectory);
    const commandEnv = {
      ...manifest.basePathEnvVar?.trim() ? { [manifest.basePathEnvVar.trim()]: VALIDATION_BASE_PATH } : {},
      ...manifest.publicSiteUrlEnvVar?.trim() ? {
        [manifest.publicSiteUrlEnvVar.trim()]: "https://template-validation.example.invalid"
      } : {},
      NODE_ENV: "production"
    };
    await runCommand(
      manifest.buildCommand?.trim() || "npm run build",
      sourceDir,
      commandEnv,
      options.json
    );
    await (0, import_promises.access)(resolveWithin(sourceDir, outputDirectory)).catch(() => {
      throw new Error(
        `Template build completed, but output directory "${outputDirectory}" was not created.`
      );
    });
  });
}
async function readManifest(sourceDir) {
  const manifestPath = (0, import_node_path.join)(sourceDir, MANIFEST_FILE_NAME);
  let parsed;
  try {
    parsed = JSON.parse(await (0, import_promises.readFile)(manifestPath, "utf8"));
  } catch (error) {
    throw new Error(
      `Template manifest "${MANIFEST_FILE_NAME}" is missing from the package root or is not valid JSON: ${getErrorMessage(error)}`
    );
  }
  return normalizeTemplatePackageManifest(parsed);
}
async function readTemplateContentDefaults(sourceDir, manifest) {
  const siteDataPath = resolveWithin(sourceDir, manifest.siteDataFile);
  let originalSiteData;
  let parsed;
  try {
    originalSiteData = await (0, import_promises.readFile)(siteDataPath, "utf8");
    parsed = JSON.parse(originalSiteData);
  } catch (error) {
    throw new Error(
      `Template site data file "${manifest.siteDataFile}" is missing or is not valid JSON: ${getErrorMessage(error)}`
    );
  }
  if (!parsed.content || typeof parsed.content !== "object" || Array.isArray(parsed.content)) {
    throw new Error(
      `Template site data file "${manifest.siteDataFile}" must contain a JSON object at "content".`
    );
  }
  const contentDefaults = structuredClone(
    parsed.content
  );
  const logoUrl = typeof parsed.shop?.logoUrl === "string" ? parsed.shop.logoUrl.trim() : "";
  if (logoUrl) {
    const common = contentDefaults.common && typeof contentDefaults.common === "object" && !Array.isArray(contentDefaults.common) ? contentDefaults.common : {};
    contentDefaults.common = {
      ...common,
      logoUrl: typeof common.logoUrl === "string" && common.logoUrl.trim() ? common.logoUrl : logoUrl
    };
  }
  return { contentDefaults, originalSiteData, siteDataPath };
}
function finalizeEditorSchema(manifest, contentDefaults) {
  return addStandardTemplateEditorFields(
    mergeTemplateEditorSchemas(
      manifest.editorSchema ?? null,
      deriveTemplateEditorSchema(contentDefaults, manifest.pages ?? [])
    )
  );
}
async function writeFixture(siteDataPath, content, requiredPages = []) {
  await (0, import_promises.mkdir)((0, import_node_path.dirname)(siteDataPath), { recursive: true });
  await (0, import_promises.writeFile)(
    siteDataPath,
    JSON.stringify(
      buildTemplateValidationSiteData(content, requiredPages),
      null,
      2
    ),
    "utf8"
  );
}
async function createSourceOnlyArchive(sourceDir, destinationPath) {
  const sourceInfo = await (0, import_promises.stat)(sourceDir).catch(() => null);
  if (!sourceInfo?.isDirectory()) {
    throw new Error(`Template source directory does not exist: ${sourceDir}`);
  }
  const zip = new import_adm_zip2.default();
  let files = 0;
  let bytes = 0;
  let excluded = 0;
  const visit = async (currentPath) => {
    const entries = await (0, import_promises.readdir)(currentPath, { withFileTypes: true });
    entries.sort((left, right) => left.name.localeCompare(right.name));
    for (const entry of entries) {
      const entryPath = (0, import_node_path.join)(currentPath, entry.name);
      const archivePath = (0, import_node_path.relative)(sourceDir, entryPath).split(import_node_path.sep).join("/");
      if (isForbiddenTemplatePackagePath(archivePath)) {
        excluded += 1;
        continue;
      }
      const info = await (0, import_promises.lstat)(entryPath);
      if (info.isSymbolicLink()) {
        throw new Error(
          `Template source contains a symbolic link that cannot be packaged safely: ${archivePath}`
        );
      }
      if (info.isDirectory()) {
        await visit(entryPath);
        continue;
      }
      if (!info.isFile()) continue;
      const content = await (0, import_promises.readFile)(entryPath);
      zip.addFile(archivePath, content);
      files += 1;
      bytes += content.byteLength;
    }
  };
  await visit(sourceDir);
  if (files === 0) throw new Error("Template source directory is empty.");
  await (0, import_promises.mkdir)((0, import_node_path.dirname)(destinationPath), { recursive: true });
  await (0, import_promises.writeFile)(destinationPath, zip.toBuffer());
  return { bytes, files, excluded };
}
async function extractArchive(buffer, destinationPath) {
  assertCleanArchive(buffer);
  await (0, import_promises.mkdir)(destinationPath, { recursive: true });
  new import_adm_zip2.default(buffer).extractAllTo(destinationPath, true);
  return destinationPath;
}
function assertCleanArchive(buffer) {
  const inspection = inspectTemplatePackageArchive(buffer);
  if (inspection.forbiddenEntries.length > 0) {
    throw new Error(
      formatTemplatePackageArchivePolicyError(inspection.forbiddenEntries)
    );
  }
  if (!inspection.entries.some((entry) => entry === MANIFEST_FILE_NAME)) {
    throw new Error(
      `${MANIFEST_FILE_NAME} must be at the ZIP root. Do not wrap the template in an extra parent directory.`
    );
  }
}
async function readArtifacts(sourceDir, outputDirectory) {
  const outputPath = resolveWithin(sourceDir, outputDirectory);
  const [sourceFiles, htmlFiles] = await Promise.all([
    collectFiles(sourceDir, /\.(?:[cm]?[jt]sx?|html?)$/i, outputPath),
    collectFiles(outputPath, /\.html?$/i)
  ]);
  const artifacts = [];
  let sourceBytes = 0;
  for (const filePath of sourceFiles.slice(0, MAX_SOURCE_FILES)) {
    const content = await (0, import_promises.readFile)(filePath, "utf8");
    sourceBytes += Buffer.byteLength(content);
    if (sourceBytes > MAX_SOURCE_BYTES) break;
    artifacts.push({
      filePath: `source/${(0, import_node_path.relative)(sourceDir, filePath).split(import_node_path.sep).join("/")}`,
      kind: "source",
      content
    });
  }
  for (const filePath of htmlFiles) {
    artifacts.push({
      filePath: (0, import_node_path.relative)(outputPath, filePath).split(import_node_path.sep).join("/"),
      kind: "html",
      content: await (0, import_promises.readFile)(filePath, "utf8")
    });
  }
  return artifacts;
}
async function collectFiles(rootPath, pattern, excludedPath) {
  const ignoredDirectories = /* @__PURE__ */ new Set([
    ".git",
    ".next",
    ".turbo",
    "build",
    "coverage",
    "dist",
    "node_modules"
  ]);
  const files = [];
  const visit = async (currentPath) => {
    if (excludedPath && (0, import_node_path.resolve)(currentPath) === (0, import_node_path.resolve)(excludedPath)) return;
    const entries = await (0, import_promises.readdir)(currentPath, { withFileTypes: true });
    for (const entry of entries) {
      const entryPath = (0, import_node_path.join)(currentPath, entry.name);
      if (entry.isDirectory()) {
        if (!ignoredDirectories.has(entry.name.toLowerCase())) {
          await visit(entryPath);
        }
      } else if (entry.isFile() && pattern.test(entry.name)) {
        files.push(entryPath);
      }
    }
  };
  await visit(rootPath);
  return files.sort();
}
async function clearGeneratedBuildArtifacts(sourceDir, outputDirectory) {
  const outputPath = resolveWithin(sourceDir, outputDirectory);
  if (outputPath !== (0, import_node_path.resolve)(sourceDir)) {
    await (0, import_promises.rm)(outputPath, { recursive: true, force: true });
  }
  for (const relativePath of [".next", ".turbo"]) {
    await (0, import_promises.rm)(resolveWithin(sourceDir, relativePath), {
      recursive: true,
      force: true
    });
  }
}
async function runCommand(command, cwd, extraEnv, quiet) {
  if (!command.trim()) return;
  await new Promise((resolvePromise, reject) => {
    const child = (0, import_node_child_process.spawn)(command, {
      cwd,
      env: { ...process.env, ...extraEnv },
      shell: true,
      stdio: ["ignore", "pipe", "pipe"]
    });
    let output = "";
    const record = (chunk, target) => {
      const text = chunk.toString();
      output = `${output}${text}`.slice(-64 * 1024);
      if (!quiet) target.write(chunk);
    };
    child.stdout?.on("data", (chunk) => record(chunk, process.stdout));
    child.stderr?.on("data", (chunk) => record(chunk, process.stderr));
    child.on("error", reject);
    child.on("close", (code, signal) => {
      if (code === 0) {
        resolvePromise();
        return;
      }
      const excerpt = formatCommandOutput(output);
      reject(
        new Error(
          [
            `Command failed: ${command}`,
            signal ? `Process stopped by signal ${signal}.` : `Exit code: ${code ?? "unknown"}.`,
            ...excerpt ? [excerpt] : []
          ].join("\n")
        )
      );
    });
  });
}
function assertContractPassed(title, errors) {
  if (errors.length === 0) return;
  const examples = errors.slice(0, 36);
  const remaining = errors.length - examples.length;
  throw new Error(
    [
      title,
      ...examples.map((error) => `- ${error}`),
      ...remaining > 0 ? [`- ${remaining} additional contract errors were omitted.`] : []
    ].join("\n")
  );
}
function resolveWithin(baseDir, relativePath) {
  const resolvedBase = (0, import_node_path.resolve)(baseDir);
  const targetPath = (0, import_node_path.resolve)(baseDir, relativePath);
  const normalizedBase = `${resolvedBase}${import_node_path.sep}`;
  if (targetPath !== resolvedBase && !targetPath.startsWith(normalizedBase)) {
    throw new Error("Template path resolves outside the workspace.");
  }
  return targetPath;
}
async function ensurePackageDestination(outputPath, force) {
  if ((0, import_node_path.extname)(outputPath).toLowerCase() !== ".zip") {
    throw new Error(
      `Package output must use the .zip extension: ${outputPath}`
    );
  }
  const existing = await (0, import_promises.stat)(outputPath).catch(() => null);
  if (existing && !force) {
    throw new Error(
      `Output already exists: ${outputPath}. Use --force to replace it after validation passes.`
    );
  }
  if (existing?.isDirectory()) {
    throw new Error(`Output path is a directory: ${outputPath}`);
  }
}
async function publishValidatedArchive(stagedArchivePath, outputPath, force) {
  const outputDirectory = (0, import_node_path.dirname)(outputPath);
  const destinationStage = (0, import_node_path.join)(
    outputDirectory,
    `.${(0, import_node_path.basename)(outputPath)}.${process.pid}-${Date.now()}.tmp`
  );
  await (0, import_promises.mkdir)(outputDirectory, { recursive: true });
  try {
    await (0, import_promises.copyFile)(stagedArchivePath, destinationStage);
    await ensurePackageDestination(outputPath, force);
    if (force) await (0, import_promises.rm)(outputPath, { force: true });
    await (0, import_promises.rename)(destinationStage, outputPath);
  } finally {
    await (0, import_promises.rm)(destinationStage, { force: true }).catch(() => void 0);
  }
}
function parseArguments(argv) {
  if (argv.includes("--help") || argv.includes("-h")) {
    printHelp();
    return null;
  }
  if (argv.includes("--version") || argv.includes("-v")) {
    process.stdout.write(`${CLI_VERSION}
`);
    return null;
  }
  const args = [...argv];
  const explicitCommand = args[0] === "validate" || args[0] === "package";
  const command = explicitCommand ? args.shift() : "validate";
  let inputPath = "";
  let outputPath;
  let json = false;
  let force = false;
  let skipBuild = false;
  let skipInstall = false;
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--json") json = true;
    else if (arg === "--force") force = true;
    else if (arg === "--skip-build") skipBuild = true;
    else if (arg === "--skip-install") skipInstall = true;
    else if (arg === "--output" || arg === "-o") {
      outputPath = args[index + 1];
      index += 1;
      if (!outputPath) throw new Error(`${arg} requires a file path.`);
    } else if (arg.startsWith("--output=")) {
      outputPath = arg.slice("--output=".length);
    } else if (arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}`);
    } else if (!inputPath) {
      inputPath = arg;
    } else {
      throw new Error(`Unexpected argument: ${arg}`);
    }
  }
  if (!inputPath) {
    throw new Error(
      `Template path is required. Run "${CLI_NAME} --help" for usage.`
    );
  }
  if (command === "package" && (skipBuild || skipInstall)) {
    throw new Error(
      "The package command cannot use --skip-build or --skip-install because the final ZIP must pass full validation."
    );
  }
  if (command === "validate" && outputPath) {
    throw new Error("--output is only valid with the package command.");
  }
  return {
    command,
    inputPath,
    outputPath,
    json,
    force,
    skipBuild,
    skipInstall
  };
}
function printHelp() {
  process.stdout.write(
    `Marketplace Template Preflight Validator v${CLI_VERSION}

`
  );
  process.stdout.write("Usage:\n");
  process.stdout.write(
    `  ${CLI_NAME} validate <template-directory-or-zip> [--json]
`
  );
  process.stdout.write(
    `  ${CLI_NAME} package <template-directory> [--output <file.zip>] [--force] [--json]

`
  );
  process.stdout.write("Commands:\n");
  process.stdout.write(
    "  validate  Validate an isolated source-only snapshot or an existing ZIP.\n"
  );
  process.stdout.write(
    "  package   Create a clean ZIP, validate that exact archive, then publish it.\n\n"
  );
  process.stdout.write("Diagnostic options:\n");
  process.stdout.write(
    "  --skip-install  Reuse dependencies in a working directory (not upload proof).\n"
  );
  process.stdout.write(
    "  --skip-build    Inspect an existing export in place (not upload proof).\n"
  );
}
function formatCommandOutput(output) {
  const lines = output.split(/\r?\n/).map((line) => line.trimEnd()).filter(Boolean);
  if (lines.length <= 28) return lines.join("\n");
  return `${lines.slice(0, 8).join("\n")}
...
${lines.slice(-20).join("\n")}`;
}
function getErrorMessage(error) {
  return error instanceof Error ? error.message : typeof error === "string" ? error : "Unknown validation error.";
}
function formatDuration(durationMs) {
  return durationMs < 1e3 ? `${durationMs}ms` : `${(durationMs / 1e3).toFixed(1)}s`;
}
function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KiB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MiB`;
}
if (require.main === module) {
  void runTemplatePreflight().then((exitCode) => {
    process.exitCode = exitCode;
  });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  runTemplatePreflight
});
