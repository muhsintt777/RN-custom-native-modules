import { NativeModules, Platform } from 'react-native';

interface ToastModuleInterface {
  showShort(message: string): void;
  showLong(message: string): void;
}

const { ToastModule } = NativeModules;

const NoOpToast: ToastModuleInterface = {
  showShort(_message: string) {
    console.warn('ToastModule is not available on', Platform.OS);
  },
  showLong(_message: string) {
    console.warn('ToastModule is not available on', Platform.OS);
  },
};

function getToastModule(): ToastModuleInterface {
  if (Platform.OS !== 'android') {
    return NoOpToast;
  }

  if (!ToastModule) {
    throw new Error(
      'ToastModule is not linked. Run "yarn android" to rebuild.'
    );
  }

  return ToastModule as ToastModuleInterface;
}

export default getToastModule();