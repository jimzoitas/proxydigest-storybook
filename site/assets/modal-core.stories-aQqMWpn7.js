import{j as o,r}from"./iframe-CePv-lBW.js";/* empty css                      */import{B as v}from"./button-BP8JDyTn.js";import{I as x}from"./input-0KVlxhgn.js";import{M as h}from"./modal-core-CWejUxCK.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BvsdG_Xk.js";import"./useRender-iarS9i92.js";import"./useRenderElement-CMBnKgDV.js";import"./Indicator-7p4dvaAo.js";import"./cn-a2cGjBH1.js";import"./Button-labQxlQU.js";import"./useButton-D8Q-0Sn6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CUC3MhZW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DMcvv_z5.js";import"./createLucideIcon-DiXqwjyw.js";import"./field-presentation-BzneZHU2.js";/* empty css                    */import"./composed-surface-CmF7Rqt1.js";import"./dialog-Cp4-KQek.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Cp_-qfu6.js";import"./overlay-events-CAiV9Psu.js";import"./as-child-button-DEqCZMsU.js";import"./AlertDialogTrigger-CCDyURFJ.js";import"./DialogTrigger-l2-Pl0Qa.js";import"./useOpenInteractionType-D0e4EEH0.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DPofB2XJ.js";import"./useOnMount-CWOdLxsK.js";import"./useAnimationFrame-CN-Wwo8Y.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-_IAzJR7R.js";import"./index-CRbCcA_c.js";import"./index-Cek0URo6.js";import"./reason-parts-Bw5MM_FC.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Do5DmRqN.js";import"./with-selector-DLFMtdh2.js";import"./useValueAsRef-MDqLawUC.js";import"./FloatingRootStore-BWfvgMIL.js";import"./useOpenChangeComplete-DXzu0P9L.js";import"./useTransitionStatus-4LO6T39z.js";import"./useValueChanged-H0fOaYiV.js";import"./store-Bp7sAq7b.js";import"./useBaseUiId-CADWuBAL.js";import"./composite-DrRmP47D.js";import"./inertValue-H5k_05Lu.js";import"./usePopupHandleStore-XoHhHvAM.js";import"./DialogRoot-BL_3e7kJ.js";import"./x-NGnIr3j0.js";import"./popover-g2oo4TZx.js";import"./overlay-anchored-CtqTdKoV.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-BeFLOjhj.js";import"./safePolygon-BJMij-EF.js";import"./useFocus-BP7niCQN.js";import"./FloatingPortalLite-BIF49pNo.js";import"./usePositioner-BLHsC2T-.js";import"./DirectionContext-iQf1EVj6.js";import"./PopoverPopup-DcU7BjVa.js";import"./useTriggerFocusGuards-CMGFLQ58.js";import"./useTriggerSwitchTransition-8egAHt7D.js";import"./useAnchoredPopupScrollLock-B0aARRJD.js";import"./ToolbarRootContext-DGtrrClq.js";import"./PreviewCardPopup-CF5jYWY_.js";import"./use-group-length-BCRbC7t7.js";import"./useTranslation-D0tu5PHh.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
