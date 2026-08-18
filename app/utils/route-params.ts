export function numberParam(
  params: Record<string, unknown>,
  key: string,
  fallback: number,
) {
  const value = params[key];

  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === 'string') {
    const parsedValue = Number(value);

    if (Number.isFinite(parsedValue)) {
      return parsedValue;
    }
  }

  return fallback;
}

export function stringParam(
  params: Record<string, unknown>,
  key: string,
  fallback = '',
) {
  const value = params[key];

  return typeof value === 'string' ? value : fallback;
}
