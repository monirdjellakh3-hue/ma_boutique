// Formate un prix avec deux décimales et le symbole € : 9.9 -> "9.90 €"
export const formatPrix = (prix) => `${prix.toFixed(2)} €`;