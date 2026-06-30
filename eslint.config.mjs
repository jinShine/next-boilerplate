import js from "@eslint/js";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import prettierRecommended from "eslint-plugin-prettier/recommended";
import globals from "globals";

/**
 * ESLint Flat Config (ESLint 9 / Next 16)
 * - eslint-config-next 가 react / react-hooks / import / jsx-a11y / typescript-eslint 추천 룰을 포함한다.
 * - prettierRecommended(=eslint-plugin-prettier + eslint-config-prettier)는 항상 마지막에 둔다.
 */
const config = [
  // ═══════════════════════════════════════════
  // 🚫 무시 패턴 (.next, build 등은 next config 가 이미 무시하지만 명시적으로 보강)
  // ═══════════════════════════════════════════
  {
    ignores: [
      ".next/**",
      "out/**",
      "dist/**",
      "build/**",
      "next-env.d.ts",
      "*.config.js",
      "*.config.cjs",
      "*.config.mjs",
      ".prettierrc.cjs",
      // PWA 빌드 산출물 (gitignore 와 동일)
      "public/sw.js",
      "public/sw.js.map",
      "public/swe-*.js",
      "public/workbox-*.js",
      "public/workbox-*.js.map",
      "public/firebase-messaging-sw.js",
    ],
  },

  // ESLint 기본 추천 규칙
  js.configs.recommended,

  // Next.js 성능 규칙 (+ react / react-hooks / import / jsx-a11y / @typescript-eslint 추천)
  ...nextCoreWebVitals,
  ...nextTypescript,

  // Prettier 연동 (항상 마지막!)
  prettierRecommended,

  // ═══════════════════════════════════════════
  // 🔧 프로젝트 커스텀 설정 & 규칙
  // ═══════════════════════════════════════════
  {
    // eslint-config-next 가 등록한 플러그인(react/import/jsx-a11y/@next/next/@typescript-eslint)을
    // 그대로 참조하기 위해 동일한 files 스코프로 맞춘다. (플러그인 재등록 시 redefine 에러)
    files: ["**/*.{js,jsx,mjs,ts,tsx,mts,cts}"],
    languageOptions: {
      globals: {
        ...globals.browser, // window, document 등 브라우저 전역 변수 사용 허용
        ...globals.node, // require, module, process 등 Node.js 전역 변수 사용 허용
        ...globals.es2021, // Promise, Map, Set 등 ES2021 전역 변수 사용 허용
      },
    },
    settings: {
      "react": {
        version: "detect",
      },
      "import/resolver": {
        typescript: {
          alwaysTryTypes: true,
        },
      },
    },
    rules: {
      // ═══════════════════════════════════════════
      // 📦 Import 규칙
      // ═══════════════════════════════════════════
      // import/order는 Prettier의 @trivago/prettier-plugin-sort-imports가 처리
      "import/order": "off",
      "import/no-duplicates": "error",
      "import/no-unresolved": "off", // TypeScript가 처리
      "import/no-named-as-default-member": "off", // dayjs 등 라이브러리 오탐 방지
      "import/no-named-as-default": "off", // next-auth 등 라이브러리 오탐 방지

      // ═══════════════════════════════════════════
      // ⚛️ React 규칙
      // ═══════════════════════════════════════════
      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off",
      "react/jsx-props-no-spreading": "off",
      "react/require-default-props": "off",
      // 함수 선언식과 화살표 함수 모두 허용 (팀 스타일에 맞게 조정)
      "react/function-component-definition": [
        "error",
        {
          namedComponents: ["arrow-function", "function-declaration"],
          unnamedComponents: "arrow-function",
        },
      ],
      "react/self-closing-comp": "error",
      "react/display-name": "off",

      // ═══════════════════════════════════════════
      // 🪝 React Hooks 규칙
      // ═══════════════════════════════════════════
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "off",
      // next 16(react-hooks v7)이 기본 활성화하는 react-compiler 계열 신규 룰.
      // 기존 동작 유지를 위해 모두 off (필요 시 개별 활성화)
      "react-hooks/static-components": "off",
      "react-hooks/use-memo": "off",
      "react-hooks/void-use-memo": "off",
      "react-hooks/preserve-manual-memoization": "off",
      "react-hooks/incompatible-library": "off",
      "react-hooks/immutability": "off",
      "react-hooks/globals": "off",
      "react-hooks/refs": "off",
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/set-state-in-render": "off",
      "react-hooks/error-boundaries": "off",
      "react-hooks/purity": "off",
      "react-hooks/unsupported-syntax": "off",
      "react-hooks/config": "off",
      "react-hooks/gating": "off",

      // ═══════════════════════════════════════════
      // 🔷 TypeScript 규칙
      // ═══════════════════════════════════════════
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/explicit-module-boundary-types": "off",
      "@typescript-eslint/no-empty-function": "off",
      "@typescript-eslint/consistent-type-imports": ["error", { "prefer": "type-imports", "fixStyle": "inline-type-imports" }],

      // ═══════════════════════════════════════════
      // 🌐 Next.js 규칙
      // ═══════════════════════════════════════════
      "@next/next/no-img-element": "off", // 필요시 "error"로 변경

      // ═══════════════════════════════════════════
      // 📝 일반 JavaScript 규칙
      // ═══════════════════════════════════════════
      "no-var": "error",
      "prefer-const": "error",
      "no-unused-vars": "off", // @typescript-eslint 버전 사용
      "eqeqeq": ["error", "always", { "null": "ignore" }], // == null 은 null/undefined 동시 체크 관용구로 허용
      "no-constant-condition": ["error", { "checkLoops": false }], // while(true) 등 의도적 무한 루프 허용
      "no-implicit-coercion": "error",
      "arrow-body-style": "off",
      "prefer-arrow-callback": "off",
      "object-shorthand": "error",
      "prefer-destructuring": [
        "warn", // 권장 사항으로 변경
        {
          array: false,
          object: true,
        },
      ],
      "no-nested-ternary": "off",
      "prefer-template": "off",
      "no-console": ["warn", { "allow": ["warn", "error"] }],
      "curly": ["error", "all"],
      "no-else-return": "off",
      "spaced-comment": "off",

      // ═══════════════════════════════════════════
      // 🏢 ForSpaceLab 전용 규칙
      // ═══════════════════════════════════════════
      // TODO, FIXME 등 주석 경고
      "no-warning-comments": [
        "warn",
        {
          terms: ["TODO", "FIXME", "XXX", "BUG"],
          location: "anywhere",
        },
      ],
      // 네이밍 컨벤션
      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "variable",
          format: ["camelCase", "UPPER_CASE", "PascalCase"],
          leadingUnderscore: "allow",
          filter: {
            regex: "^_",
            match: false,
          },
        },
        {
          selector: "function",
          format: ["camelCase", "PascalCase"],
        },
        {
          selector: "interface",
          format: ["PascalCase"],
        },
        {
          selector: "typeAlias",
          format: ["PascalCase", "UPPER_CASE"],
        },
        {
          selector: "enum",
          format: ["PascalCase"],
        },
        {
          selector: "enumMember",
          format: ["UPPER_CASE", "PascalCase"],
        },
      ],

      // ═══════════════════════════════════════════
      // 🌟 Airbnb 스타일 추가 규칙 (유명 기업 표준)
      // ═══════════════════════════════════════════
      // 파라미터 재할당 금지 (불변성 유지)
      "no-param-reassign": [
        "error",
        {
          props: true,
          ignorePropertyModificationsFor: [
            "state", // Redux toolkit
            "acc", // reduce accumulator
            "e", // event
            "ctx", // context
            "req", // express request
            "res", // express response
            "draft", // immer
            "config", // axios interceptor
          ],
        },
      ],
      // 변수 섀도잉 금지
      "@typescript-eslint/no-shadow": "off",
      "no-shadow": "off", // @typescript-eslint 버전 사용
      // 선언 전 사용 금지
      "@typescript-eslint/no-use-before-define": [
        "error",
        {
          functions: false,
          classes: false,
          variables: false,
        },
      ],
      "no-use-before-define": "off", // @typescript-eslint 버전 사용
      // 일관된 return
      "consistent-return": "off",
      // 불필요한 조건문 금지
      "no-lonely-if": "error",
      // 불필요한 삼항 연산자 금지
      "no-unneeded-ternary": "error",
      // default case 필수
      "default-case": "error",
      // switch문 default를 마지막에
      "default-case-last": "error",
      // 빈 catch 블록 금지
      "no-empty": ["error", { allowEmptyCatch: false }],
      // return await — type-aware 규칙이라 parserOptions.project 필요. 성능상 비활성화
      // "@typescript-eslint/return-await": ["error", "in-try-catch"],
      // async 함수는 await 필수
      "require-await": "off",
      // 배열 메서드 콜백에서 return 필수
      "array-callback-return": ["error", { allowImplicit: true }],
      // 불필요한 생성자 금지
      "no-useless-constructor": "off",
      "@typescript-eslint/no-useless-constructor": "error",
      // Promise executor에서 async 금지
      "no-async-promise-executor": "error",
      // await in loop 경고 (병렬 처리 권장)
      "no-await-in-loop": "warn",
    },
  },
];

export default config;
