import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import App from './App';

test('renders HelloWorld and increments Counter on click', () => {
    const { getByText } = render(<App />);

    expect(getByText('Hello World!')).toBeInTheDocument();
    expect(getByText('Count: 5')).toBeInTheDocument();

    fireEvent.click(getByText('Increment'));
    expect(getByText('Count: 6')).toBeInTheDocument();
});

test('filters items by search input and category dropdown', () => {
    const { getByPlaceholderText, getByText, queryByText } = render(<App />);

    expect(getByText('Apple')).toBeInTheDocument();
    expect(getByText('Carrot')).toBeInTheDocument();

    const searchInput = getByPlaceholderText('Search');
    fireEvent.change(searchInput, { target: { value: 'car' } });
    expect(getByText('Carrot')).toBeInTheDocument();
    expect(queryByText('Apple')).not.toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: '' } });

    const dropdownToggle = document.getElementById('produce-type-dropdown');
    fireEvent.click(dropdownToggle);
    fireEvent.click(getByText('Fruit'));

    expect(getByText('Apple')).toBeInTheDocument();
    expect(queryByText('Carrot')).not.toBeInTheDocument();
});