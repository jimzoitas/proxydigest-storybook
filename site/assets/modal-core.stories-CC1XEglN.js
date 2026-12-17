import{j as o,r}from"./iframe-BGrzGH8q.js";/* empty css                      */import{B as v}from"./button-Is2d2b6y.js";import{I as x}from"./input-C2cRJC2k.js";import{M as h}from"./modal-core-D88X9dnt.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BRC0uCJj.js";import"./useRender-B6aaJ1tP.js";import"./useRenderElement-BBkIDt0X.js";import"./Indicator-CePsnr6H.js";import"./cn-a2cGjBH1.js";import"./Button-CUq15Z3A.js";import"./useButton-DoNw6nma.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CYsOOd49.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Cxis2zkO.js";import"./createLucideIcon-Bo6E_Hfg.js";import"./field-presentation-DMvzC02V.js";/* empty css                    */import"./composed-surface-DTfdG3W4.js";import"./dialog-38zA_c_a.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CQ7KQKp0.js";import"./overlay-events-D2Yuyn-p.js";import"./as-child-button-Brw-3F-w.js";import"./AlertDialogTrigger-h_9C4yDg.js";import"./DialogTrigger-CTquWRFQ.js";import"./useOpenInteractionType-SJPfIJf9.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DcIy0l5D.js";import"./useOnMount-CIRf7aXT.js";import"./useAnimationFrame-Cj_KPkJJ.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-BIDb7Pxj.js";import"./index-DTyQGeuP.js";import"./index-C6L-0tFr.js";import"./reason-parts-N81TDxoK.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-C1thNkoY.js";import"./with-selector-D2DMPS3T.js";import"./useValueAsRef-C3ers6P_.js";import"./FloatingRootStore-DlXDNJyU.js";import"./useOpenChangeComplete-CK2SU7J3.js";import"./useTransitionStatus-CpIyT6SW.js";import"./useValueChanged-Ba5YN2yE.js";import"./store-Uw5odi5y.js";import"./useBaseUiId-CnGNlUKN.js";import"./composite-DrRmP47D.js";import"./inertValue-CqoeDb8X.js";import"./usePopupHandleStore-CRPqOUWQ.js";import"./DialogRoot-ChL7oIwo.js";import"./x-CLJ7auEx.js";import"./popover-Dk2b6xaf.js";import"./overlay-anchored-CcOQFdyp.js";import"./numeric-defaults-C4vUe1JI.js";import"./TooltipProvider-9astACDf.js";import"./safePolygon-aWU72sSx.js";import"./useFocus-8NVTu9pg.js";import"./FloatingPortalLite-hsP3yWUj.js";import"./usePositioner-BLJLL_Dz.js";import"./DirectionContext-3Z9vzXjs.js";import"./PopoverPopup-cvPDsmDm.js";import"./useTriggerFocusGuards-vFW9s_HT.js";import"./useTriggerSwitchTransition-CcfDg1Ko.js";import"./useAnchoredPopupScrollLock-BVQWKOVu.js";import"./ToolbarRootContext-8OUNb_nT.js";import"./PreviewCardPopup-CZf1n6Y7.js";import"./use-group-length-BJTygrpq.js";import"./useTranslation-DtR_iTWS.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
