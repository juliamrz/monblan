const pickerFrom = datepicker('#from', {
  id: 1,
  formatter: (input, date) => {
    input.value = date.toLocaleDateString('uk-UA');
  },
  customDays: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
});

const pickerTo = datepicker('#to', {
  id: 1,
  formatter: (input, date) => {
    input.value = date.toLocaleDateString('uk-UA');
  },
  customDays: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
});

document.querySelectorAll('.date-input').forEach(wrapper => {
  wrapper.querySelector('.clear-btn').addEventListener('click', () => {
    const input = wrapper.querySelector('input');
    input.value = '';

    if (input.id === 'from') pickerFrom.setDate();
    if (input.id === 'to') pickerTo.setDate();
  });
});
