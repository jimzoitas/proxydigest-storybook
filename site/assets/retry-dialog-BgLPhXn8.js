import{j as c}from"./iframe-CQoO2a-g.js";import{u as g,a as p,g as d,h as n,i as m}from"./store-ClioeCdw.js";import{D as f}from"./dialog-core-BYG66hTd.js";import{u}from"./useTranslation-B3VEYkDv.js";const y=()=>{const{t:o}=u("common"),e=g(),{showRetryDialog:t,retryDialogMessage:a,retryDialogTitle:r}=p(d),i=()=>e(m()),s=()=>e(n());return c.jsx(f,{title:r||o("dialogs.confirmOperation.title"),description:a||o("dialogs.confirmOperation.retryMessage"),confirmLabel:o("buttons.ok"),cancelLabel:o("buttons.cancel"),open:t,onConfirm:i,onCancel:s,onOpenChange:l=>{l||e(n())}})};y.__docgenInfo={description:`A global dialog component used for retrying failed operations or operations that require user confirmation
It uses DialogCore for consistent UI and Redux state to control open/close and confirm/cancel logic.

This dialog is triggered when a retryable error occurs in a Redux-Saga
The saga dispatches \`showRetryDialog()\` and waits for the user's response via \`confirmRetry()\` or \`cancelRetry()\`.

Controlled via:
- state.ui.showRetryDialog (boolean)
- state.ui.retryDialogMessage (string, optional)
- state.ui.retryDialogTitle (string, optional)

Actions:
- confirmRetry(), cancelRetry() actions (handled in saga)`,methods:[],displayName:"RetryDialog"};export{y as R};
