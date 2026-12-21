import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import Content from './components/content/Content';
test('renders supplied title and description',()=>{render(<Content title="Example heading" description="Example body"/>);expect(screen.getByRole('heading').textContent).toBe('Example heading');expect(screen.getByText('Example body')).toBeTruthy();});
