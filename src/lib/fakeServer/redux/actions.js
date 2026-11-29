import { createAction } from "@reduxjs/toolkit";

/**
 * This should trigger user delete, sessions of user delete
 * This should not modify any reports deletion, orphaned ones will render Anon
 */
export const userDeleted = createAction('fake/userDeleted')