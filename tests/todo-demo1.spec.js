import { test, expect } from '@playwright/test';

test('test @sanity', async ({ page }) => {
    await page.goto('https://todomvc.com/examples/react/dist/');

    await page.getByTestId('text-input').fill('Buy Groceries');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('text-input').fill('Go for a walk');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('text-input').fill('Rest');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('text-input').fill('Play');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('text-input').fill('Sleep');
    await page.getByTestId('text-input').press('Enter');

    await page.getByRole('listitem').filter({ hasText: 'Buy Groceries' }).getByTestId('todo-item-toggle').check();
    await page.getByRole('listitem').filter({ hasText: 'Rest' }).getByTestId('todo-item-toggle').check();

    await page.getByRole('link', { name: 'Active' }).click();
    await page.getByRole('link', { name: 'Completed' }).click();
    await page.getByRole('link', { name: 'All' }).click();
    await page.getByRole('link', { name: 'Active' }).click();

    await expect(page.getByText('Play')).toBeVisible();
    await expect(page.getByTestId('todo-list')).toContainText('Go for a walk');

    await expect(page.locator('.todo-list li')).toHaveCount(10);

    await page.getByRole('link', { name: 'All' }).click();
    await page.getByRole('button', { name: 'Clear completed' }).click();
    await page.getByRole('link', { name: 'Active' }).click();
    await page.getByRole('link', { name: 'Completed' }).click();


});