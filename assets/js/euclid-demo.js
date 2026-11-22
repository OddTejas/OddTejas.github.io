(() => {
  document.querySelectorAll('.euclid-demo').forEach(root => {
  const method = root.dataset.method || 'subtract';
  const prefix = method === 'divide' ? 'division-' : '';
  const find = id => root.querySelector('#' + prefix + id);
  const inputA = find('length-a');
  const inputB = find('length-b');
  const history = find('euclid-history-list');
  const next = find('euclid-next');
  let initialA = Number(inputA.value);
  let initialB = Number(inputB.value);
  let a = initialA;
  let b = initialB;
  let steps = 0;

  function comparison() {
    let larger = Math.max(initialA, initialB);
    let smaller = Math.min(initialA, initialB);
    let subtractions = 0;
    let divisions = 0;
    while (smaller > 0) {
      subtractions += Math.floor(larger / smaller);
      divisions++;
      [larger, smaller] = [smaller, larger % smaller];
    }
    if (find('euclid-comparison')) find('euclid-comparison').textContent = `To reach zero: ${subtractions} subtraction${subtractions === 1 ? '' : 's'} or ${divisions} division${divisions === 1 ? '' : 's'}. Both give GCD ${larger}.`;
  }

  function render() {
    const scale = Math.max(initialA, initialB);
    find('rod-a').style.width = `${100 * a / scale}%`;
    find('rod-b').style.width = `${100 * b / scale}%`;
    find('value-a').textContent = a;
    find('value-b').textContent = b;
    find('euclid-step').textContent = `Step ${steps}`;
    const finished = a === 0 || b === 0;
    next.disabled = finished;
    const longer = Math.max(a, b);
    const shorter = Math.min(a, b);
    const quotient = finished ? 0 : Math.floor(longer / shorter);
    find('euclid-explanation').textContent = finished
      ? 'One length is now zero. The remaining length is the greatest common divisor.'
      : method === 'subtract'
        ? `Subtract ${shorter} from ${longer}. The remaining length will be ${longer - shorter}.`
        : `${longer} = ${quotient} × ${shorter} + ${longer % shorter}. One division bundles ${quotient} subtraction${quotient === 1 ? '' : 's'} into one step. Keep ${shorter} and the remainder ${longer % shorter}.`;
    next.textContent = method === 'subtract' ? 'Subtract shorter length →' : 'Take the remainder →';
    find('euclid-history-title').textContent = method === 'subtract' ? 'Subtraction record' : 'Division record';
    find('euclid-result').textContent = finished
      ? `gcd(${initialA}, ${initialB}) = ${longer}` : '';
  }

  function reset() {
    a = initialA;
    b = initialB;
    steps = 0;
    history.replaceChildren();
    find('euclid-error').hidden = true;
    comparison();
    render();
  }

  find('euclid-inputs').addEventListener('submit', event => {
    event.preventDefault();
    const values = [Number(inputA.value), Number(inputB.value)];
    if (values.some(value => !Number.isSafeInteger(value) || value < 1 || value > 1000)) {
      find('euclid-error').textContent = 'Enter two whole numbers from 1 to 1000.';
      find('euclid-error').hidden = false;
      return;
    }
    [initialA, initialB] = values;
    reset();
  });

  next.addEventListener('click', () => {
    if (a === 0 || b === 0) return;
    const longer = Math.max(a, b);
    const shorter = Math.min(a, b);
    const remainder = method === 'subtract' ? longer - shorter : longer % shorter;
    if (a >= b) a = remainder;
    else b = remainder;
    steps++;
    const item = document.createElement('li');
    item.textContent = method === 'subtract'
      ? `${longer} − ${shorter} = ${remainder}`
      : `${longer} = ${Math.floor(longer / shorter)} × ${shorter} + ${remainder}`;
    history.appendChild(item);
    render();
  });
  find('euclid-example')?.addEventListener('click', () => {
    inputA.value = initialA = 997;
    inputB.value = initialB = 1;
    reset();
  });
  find('euclid-reset').addEventListener('click', () => {
    inputA.value = initialA;
    inputB.value = initialB;
    reset();
  });
  reset();
  });
})();
