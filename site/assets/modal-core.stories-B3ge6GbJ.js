import{j as o,r}from"./iframe-D8FNQgxf.js";/* empty css                      */import{B as v}from"./button-Do2un5RK.js";import{I as x}from"./input-CHSmB_tq.js";import{M as h}from"./modal-core-DVlsAam7.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-D1PW86bV.js";import"./useRender-m0vEKkkW.js";import"./useRenderElement-BO4PJQui.js";import"./Indicator-BlFwV9fb.js";import"./cn-a2cGjBH1.js";import"./Button-CmEbQeKU.js";import"./useButton-C2XSa-da.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D1RB0dzU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-pQEcPhxN.js";import"./createLucideIcon-CGR1Q9zB.js";import"./field-presentation-RHD3Uj5t.js";/* empty css                    */import"./composed-surface-PPKxitrU.js";import"./dialog-DoL8RR6R.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CXRkBzw1.js";import"./overlay-events-D378ggrC.js";import"./as-child-button-CRrBQKxX.js";import"./AlertDialogTrigger-DSCAqpHI.js";import"./DialogTrigger-BM_Ytv3K.js";import"./useOpenInteractionType-CbSndmAW.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-CosnqtH5.js";import"./useOnMount-CJNdQ3_g.js";import"./useAnimationFrame-E7kvnAU4.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DvAR2Iu1.js";import"./index-CJH8hT2g.js";import"./index-Pi21pPNA.js";import"./reason-parts-CVoeFi1e.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-ClJkr2Fz.js";import"./with-selector-B2FOxClz.js";import"./useValueAsRef-Ba0i8lPe.js";import"./FloatingRootStore-DscUMh4G.js";import"./useOpenChangeComplete-G4mCNxQT.js";import"./useTransitionStatus-Dk4sKdCE.js";import"./useValueChanged-Sr4wmEQV.js";import"./store-CMZ042Xx.js";import"./useBaseUiId-8-y_KJNT.js";import"./composite-DrRmP47D.js";import"./inertValue-pZGyyqyA.js";import"./usePopupHandleStore-BMlT8C6J.js";import"./DialogRoot-BAx_Gi1b.js";import"./x-BA6DPkGP.js";import"./popover-DKUTAFQW.js";import"./overlay-anchored-czMaAPe6.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-BXz3v6JZ.js";import"./safePolygon-C51KduxO.js";import"./useFocus-BHfZJB_Q.js";import"./FloatingPortalLite-z2Bnv2Yp.js";import"./usePositioner-ZqYVIsRV.js";import"./DirectionContext-CQsR29Ip.js";import"./PopoverPopup-B_Un6Mqe.js";import"./useTriggerFocusGuards-CgbmiY9v.js";import"./useTriggerSwitchTransition-DZJaOhB6.js";import"./useAnchoredPopupScrollLock-BaJ6l-z1.js";import"./ToolbarRootContext-BSxkwgb5.js";import"./PreviewCardPopup-CgiQYZNP.js";import"./use-group-length-Duc1X_RK.js";import"./useTranslation-CiX1zNw0.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: 480
      }
    }
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open form modal"
    }));
    const dialog = within(await within(document.body).findByRole("dialog", {
      name: "Edit details"
    }));
    await userEvent.clear(dialog.getByRole("textbox", {
      name: "Name"
    }));
    await userEvent.type(dialog.getByRole("textbox", {
      name: "Name"
    }), "Updated title");
    await userEvent.click(dialog.getByRole("button", {
      name: "Save"
    }));
    await expect(canvas.getByText("Saved locally: Updated title")).toBeVisible();
    await expect(args.onConfirm).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", {
      name: "Open form modal"
    }));
    await userEvent.click(within(await within(document.body).findByRole("dialog", {
      name: "Edit details"
    })).getByRole("button", {
      name: "Cancel"
    }));
    await expect(args.onCancel).toHaveBeenCalled();
  }
}`,...d.parameters?.docs?.source}}};const qe=["Playground","InitiallyOpen","SubmitAndCancel"];export{c as InitiallyOpen,p as Playground,d as SubmitAndCancel,qe as __namedExportsOrder,Ve as default};
