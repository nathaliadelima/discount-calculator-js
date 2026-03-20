function calcularDesconto() {
  let preco = parseFloat(document.getElementById("preco").value);
  let desconto = parseFloat(document.getElementById("desconto").value);

  if (preco <= 0 || desconto <= 0) {
    alert(
      "Valores inválidos. O preço e o desconto devem ser maiores que zero.",
    );
  } else {
    let valorDesconto = (preco * desconto) / 100;
    let precoFinal = preco - valorDesconto;

    console.log("Preço original: " + preco);
    console.log("Valor do desconto: " + valorDesconto);
    console.log("Preço final: " + precoFinal);

    alert(
      "Preço original: " +
        preco +
        "\nDesconto: " +
        valorDesconto +
        "\nPreço final: " +
        precoFinal,
    );
  }
}
