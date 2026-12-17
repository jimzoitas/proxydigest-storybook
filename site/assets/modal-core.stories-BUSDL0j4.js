import{j as o,r}from"./iframe-BjvWPnyK.js";/* empty css                      */import{B as v}from"./button-Bue4b2zr.js";import{I as x}from"./input-XtsTfUay.js";import{M as h}from"./modal-core-OEjuVabA.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DeEh5QDt.js";import"./useRender-5hwJWj-m.js";import"./useRenderElement-CUxYBNVD.js";import"./Indicator-BbUXynrK.js";import"./cn-a2cGjBH1.js";import"./Button-Cx8JiHJ9.js";import"./useButton-D4TaSAup.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Jypue9m7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Di1N_ncT.js";import"./createLucideIcon-Cst-62XH.js";import"./field-presentation-DGsD8zYX.js";/* empty css                    */import"./composed-surface-IsnV1Y0M.js";import"./dialog-CDlgo7cZ.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-B14xqFbT.js";import"./overlay-events-DF8aqJ2Z.js";import"./as-child-button-DS75Nye9.js";import"./AlertDialogTrigger-Po_7b6ba.js";import"./DialogTrigger-B6chbW2f.js";import"./useOpenInteractionType-B_c1pxD5.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-CG8Utu8N.js";import"./useOnMount-QWsl7amc.js";import"./useAnimationFrame-KE0rP50r.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CXZSuGts.js";import"./index-BR426Zdn.js";import"./index-BNIh_lgU.js";import"./reason-parts-DmR8x-tc.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Csep_xQR.js";import"./with-selector-BfxszuUV.js";import"./useValueAsRef-Bpk55vz3.js";import"./FloatingRootStore-BJ3RDSmT.js";import"./useOpenChangeComplete-B0mV3NUQ.js";import"./useTransitionStatus-C9Ma2ERp.js";import"./useValueChanged-CCLhPkH7.js";import"./store-BYvbM3Jq.js";import"./useBaseUiId-BxgKKo5T.js";import"./composite-DrRmP47D.js";import"./inertValue-dwsUwOpw.js";import"./usePopupHandleStore-D2Mi7w5A.js";import"./DialogRoot-CImFpmRw.js";import"./x-LPDnvSpi.js";import"./popover-B7XEbJLJ.js";import"./overlay-anchored-CAWLfGyA.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-DXJle5Rn.js";import"./safePolygon-CGDnFCJy.js";import"./useFocus-DeqVpcQJ.js";import"./FloatingPortalLite-B5nuJI0h.js";import"./usePositioner-DZCb8KGW.js";import"./DirectionContext-CiXpF0HC.js";import"./PopoverPopup-BE_kYOgj.js";import"./useTriggerFocusGuards-CLjJVQEZ.js";import"./useTriggerSwitchTransition-DjIxh34m.js";import"./useAnchoredPopupScrollLock-BnI-olqs.js";import"./ToolbarRootContext-BN0baKtO.js";import"./PreviewCardPopup-IUUwqY8M.js";import"./use-group-length-BhnCW1W9.js";import"./useTranslation-DQ-sntod.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
