export const mat = (color: string, roughness = 0.82) => (
  <meshStandardMaterial
    color={color}
    roughness={roughness}
    flatShading
  />
);

export const COLORS = {
  skin: '#F4B98D',
  hair: '#49352D',
  coat: '#F5F3EE',
  coatShadow: '#D8D5D0',
  trousers: '#343B53',
  tie: '#C85C50',
  cyan: '#36C9B5',
  cyanLight: '#70E4D2',
  cyanDark: '#238F83',
  eye: '#24202A',
  gold: '#FFCE69',
};
