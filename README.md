# email-components

React Email building blocks used by the email editor. Every change goes through a PR; CI typechecks and renders every block.

## The contract

`src/index.tsx` exports:

- `blocks`: each block's component plus its `fields` schema. The editor builds its UI from this.
- `validate(doc)`: checks content against the schema.
- `renderEmail(doc)`: structure plus content, rendered to HTML.

**Breaking change** = renaming or removing a field, or making one required. Already-approved emails that no longer validate are held back and sent to editors. Visual changes are reviewed once per release in the editor, not per email.

## Adding a block

1. Add the component in `src/blocks/`.
2. Register it in `blocks`.
3. Add sample content in `src/index.test.tsx`. The test fails until you do.

