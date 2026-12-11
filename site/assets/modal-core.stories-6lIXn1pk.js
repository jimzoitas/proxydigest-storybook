import{j as o,r}from"./iframe-bx1BQzm6.js";/* empty css                      */import{B as v}from"./button-BHHVwflt.js";import{I as x}from"./input-D6K8fHWC.js";import{M as h}from"./modal-core-CaYtb-1x.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BgchImPt.js";import"./useRender-DbXroS5Q.js";import"./useRenderElement-D0oljFZp.js";import"./Indicator-Cfq33yL3.js";import"./cn-a2cGjBH1.js";import"./Button-Cba2JScv.js";import"./useButton-Ba9Czrrh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-9pcHsK5O.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DmzFjDHV.js";import"./createLucideIcon-B-QvU1tI.js";import"./field-presentation-BCRXTqwV.js";/* empty css                    */import"./composed-surface-DCTFg-S_.js";import"./dialog-_xDFL4Dy.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-eglmehtx.js";import"./overlay-events-B1zGF0RD.js";import"./as-child-button-BQ8ugrl1.js";import"./AlertDialogTrigger-CwbjT2rE.js";import"./DialogTrigger-JtcYuEbf.js";import"./useOpenInteractionType-DGlPU9KK.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DYCiqA3v.js";import"./useOnMount-C6B4gTt3.js";import"./useAnimationFrame-Dz6uLpnZ.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-I97tKfGM.js";import"./index-xTWx6iXD.js";import"./index-BxRpWlUK.js";import"./reason-parts-Dnz53NAh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DFRUqh6P.js";import"./with-selector-CO1OmYH1.js";import"./useValueAsRef-CNz25wvN.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BzpfVwP3.js";import"./useOpenChangeComplete-CdV3QwN4.js";import"./useTransitionStatus-Cj0FRuTx.js";import"./useValueChanged-CQ-tgJpf.js";import"./store-Ccrvqmow.js";import"./useBaseUiId-BMeNzec2.js";import"./composite-DrRmP47D.js";import"./inertValue-D3Nmoc8f.js";import"./usePopupHandleStore-D8RzqS7n.js";import"./DialogRoot-CFkMJwhD.js";import"./x-CQwJFxD4.js";import"./popover-DPHUICuo.js";import"./overlay-anchored-CFYiJvZ4.js";import"./numeric-defaults-CN59OtHQ.js";import"./TooltipProvider-i7HhfSF0.js";import"./safePolygon-Hv1GYpXL.js";import"./useFocus-BrKcoAfA.js";import"./FloatingPortalLite-WHowzOpj.js";import"./usePositioner-Cl9DveIb.js";import"./DirectionContext-DwXBHn6f.js";import"./PopoverPopup-B3z2hW8M.js";import"./useTriggerFocusGuards-B2e0VOxV.js";import"./useTriggerSwitchTransition-CXC6GTMa.js";import"./useAnchoredPopupScrollLock-D2Jret7B.js";import"./ToolbarRootContext-B_vIj8Yh.js";import"./PreviewCardPopup-BJBPlH-9.js";import"./use-group-length-DkPhMSn-.js";import"./useTranslation-CIIzysMc.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
