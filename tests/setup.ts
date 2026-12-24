import 'reflect-metadata';
import '@testing-library/jest-dom';

// ルートから import すると、テストのファイルごとにすべての言語のデータを読み込む。
// `/locale/en` の faker は、ルートの faker と同じインスタンス
import { faker } from '@faker-js/faker/locale/en';
// DI Container のテスト用設定
import { container } from 'tsyringe';
import { beforeEach } from 'vitest';

// テスト前にコンテナをクリア・fakerシードをリセット（再現性確保）
beforeEach(() => {
  container.clearInstances();
  faker.seed(12345);
});
