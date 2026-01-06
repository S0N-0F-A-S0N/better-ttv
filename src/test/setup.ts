import { vi } from 'vitest';

// Mock the settingsManager
const mockSettingsManager = {
  setSettings: vi.fn(),
  getSetting: vi.fn(),
  on: vi.fn(),
  onChange: vi.fn(),
};
vi.mock('../script/lib/settings', () => ({
  default: mockSettingsManager,
}));

// Mock the useSettingState hook
const mockUseSettingState = vi.fn();
vi.mock('../script/hooks/useSettingState', () => ({
  default: mockUseSettingState,
}));
