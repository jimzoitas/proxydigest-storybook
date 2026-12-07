import{j as o,r}from"./iframe-Bz6VlTM5.js";/* empty css                      */import{B as v}from"./button-B9YEzHJm.js";import{I as x}from"./input-DfpMIb72.js";import{M as h}from"./modal-core-R6P5W1tQ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CdP0RMwC.js";import"./useRender-zLFmNrWK.js";import"./useRenderElement-Yh9uWtZ9.js";import"./Indicator-Cex1T2pU.js";import"./cn-a2cGjBH1.js";import"./Button-BfQYqWB6.js";import"./useButton-nhuOPtwu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DAlU-S0Q.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CPF5cslY.js";import"./createLucideIcon-DN0Yxi88.js";import"./field-presentation-DBZwfQlx.js";/* empty css                    */import"./composed-surface-CJ8uM0G4.js";import"./dialog-BzkwTix7.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BksPqqRa.js";import"./overlay-events-BpRK8F7I.js";import"./as-child-button-Dvla2ENN.js";import"./AlertDialogTrigger-xV0MYoVY.js";import"./DialogTrigger-A1cheg10.js";import"./useOpenInteractionType-BhgnAg5V.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-C7YPw5U4.js";import"./useOnMount-B85C_1At.js";import"./useAnimationFrame-DK-Smtxy.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BUKPsTo1.js";import"./index-PnPoBRIJ.js";import"./index-_Lk4XSE6.js";import"./reason-parts-d5lZahW3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DsgDuWnD.js";import"./with-selector-gJhQv1uF.js";import"./useValueAsRef-D-jY4A0m.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-B2b5Pyj6.js";import"./useOpenChangeComplete-18IiYclP.js";import"./useTransitionStatus-C4Jd5KEd.js";import"./useValueChanged-rAtkSAaR.js";import"./store-DZNZGoWn.js";import"./useBaseUiId-BWkuU6wJ.js";import"./composite-DrRmP47D.js";import"./inertValue-Di7kVbMR.js";import"./usePopupHandleStore-DwQ0Z6Kc.js";import"./DialogRoot-DP0qnX0q.js";import"./x-YVFBp9d5.js";import"./popover-CtV-M_Ih.js";import"./overlay-anchored-DHj41YCi.js";import"./numeric-defaults-BpAJhb5R.js";import"./TooltipProvider-DqNYgQaf.js";import"./safePolygon-DcZIKZUS.js";import"./useFocus-DoCP1WuT.js";import"./FloatingPortalLite-IHfpEk45.js";import"./usePositioner-Ca0N6_TK.js";import"./DirectionContext-BXN5c0tO.js";import"./PopoverPopup-C3SJyr95.js";import"./useTriggerFocusGuards-D7RumUNF.js";import"./useTriggerSwitchTransition-imVXOgNG.js";import"./useAnchoredPopupScrollLock-DRIWyp0M.js";import"./ToolbarRootContext-BqMbBCT4.js";import"./PreviewCardPopup-CkgAdgkG.js";import"./use-group-length-D8XQcU5e.js";import"./useTranslation-Cth2MGVf.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const Ke=["Playground","InitiallyOpen","SubmitAndCancel"];export{c as InitiallyOpen,p as Playground,d as SubmitAndCancel,Ke as __namedExportsOrder,qe as default};
