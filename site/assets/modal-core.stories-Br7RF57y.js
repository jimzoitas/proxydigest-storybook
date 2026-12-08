import{j as o,r}from"./iframe-YRJxU8gE.js";/* empty css                      */import{B as v}from"./button-hhIKPq_p.js";import{I as x}from"./input-7Yy7KV14.js";import{M as h}from"./modal-core-DvC8l8Du.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DtmaXrlL.js";import"./useRender-ikfuXbbN.js";import"./useRenderElement-8x492T6t.js";import"./Indicator-DhTUT8Dm.js";import"./cn-a2cGjBH1.js";import"./Button-C0yEvfTm.js";import"./useButton-C63-WLYP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-3X58sVaN.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B368YrH0.js";import"./createLucideIcon-9sqS3ya1.js";import"./field-presentation-D_QA4PKE.js";/* empty css                    */import"./composed-surface-mRaaWGJM.js";import"./dialog-paH6WG8P.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Cth5VXbo.js";import"./overlay-events-CtWjuC1Y.js";import"./as-child-button-BR2_nTZ4.js";import"./AlertDialogTrigger-DbIcvfoc.js";import"./DialogTrigger-ClzGpPHX.js";import"./useOpenInteractionType-Cs0zO_43.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-Ch4rWnmE.js";import"./useOnMount-BA8t-rR3.js";import"./useAnimationFrame-DKCi3T6l.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CiILFgse.js";import"./index-Bh0OBY3s.js";import"./index-BFMQHWxK.js";import"./reason-parts-BGAujQ2W.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-isb9BvqI.js";import"./with-selector-1DJS1frk.js";import"./useValueAsRef-DXpVHNFz.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DoaIuyfV.js";import"./useOpenChangeComplete-DnKfY1Fm.js";import"./useTransitionStatus-BeSikODy.js";import"./useValueChanged-D7W9NKSl.js";import"./store-D8DgEj8z.js";import"./useBaseUiId-CGamgoMf.js";import"./composite-DrRmP47D.js";import"./inertValue-DaQszY9P.js";import"./usePopupHandleStore-7EvS5vHM.js";import"./DialogRoot-BQPU4_7U.js";import"./x-CRJAq0V0.js";import"./popover-DXkEGLFF.js";import"./overlay-anchored-DnXB_V4b.js";import"./numeric-defaults-BpAJhb5R.js";import"./TooltipProvider-DKEq80UU.js";import"./safePolygon-nbKLEQug.js";import"./useFocus-5y4jY71O.js";import"./FloatingPortalLite-Y8_m7b6z.js";import"./usePositioner-BDd1D-8V.js";import"./DirectionContext-C4nlndpE.js";import"./PopoverPopup-mBmEPs_t.js";import"./useTriggerFocusGuards-C3eOzYM4.js";import"./useTriggerSwitchTransition-mJjOrkWM.js";import"./useAnchoredPopupScrollLock-DVoiAo9Y.js";import"./ToolbarRootContext-BNz_zaBE.js";import"./PreviewCardPopup-BymAwNdj.js";import"./use-group-length-Bi9jPKdC.js";import"./useTranslation-BsfNSMVc.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
