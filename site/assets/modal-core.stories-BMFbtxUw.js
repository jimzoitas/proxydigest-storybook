import{j as o,r}from"./iframe-fGB-zvpx.js";/* empty css                      */import{B as v}from"./button-B1NIBtJS.js";import{I as x}from"./input-DQEk3bIx.js";import{M as h}from"./modal-core-7_dNw6E2.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CHJTvB54.js";import"./useRender-BnkXIJki.js";import"./useRenderElement-CdGnls0R.js";import"./Indicator-CoeiQ8Vy.js";import"./cn-a2cGjBH1.js";import"./Button-CXhSmY8P.js";import"./useButton-BvMrkGKj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-7FqOw3na.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DVpeth2h.js";import"./createLucideIcon-Dw-3MeJl.js";import"./field-presentation-BhZ9zU7S.js";/* empty css                    */import"./composed-surface-DtNCfzXx.js";import"./dialog-BT0d4zZW.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-jm-xMASO.js";import"./overlay-events-CfEv_0a6.js";import"./as-child-button-CHiwiQke.js";import"./AlertDialogTrigger-Bfh-r_Yv.js";import"./DialogTrigger-DUMpFdFq.js";import"./useOpenInteractionType-Dz3azjmE.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DiKvOeoz.js";import"./useOnMount-DOGDA9mL.js";import"./useAnimationFrame-qfMpzzIi.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BHgUDUxV.js";import"./index-b50tLOK9.js";import"./index-ISsngAd-.js";import"./reason-parts-CmOINPiW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BAi_nTiy.js";import"./with-selector-Cxyy9U-a.js";import"./useValueAsRef-CcVC5gYQ.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-ByuUm0qB.js";import"./useOpenChangeComplete-DRcXiP2t.js";import"./useTransitionStatus-D2HGVIf0.js";import"./useValueChanged-BkQpcsRk.js";import"./store-DyQPcUcX.js";import"./useBaseUiId-DO3Ko0t0.js";import"./composite-DrRmP47D.js";import"./inertValue-cFTePzoF.js";import"./usePopupHandleStore-5tlFx43W.js";import"./DialogRoot-C1CGPCbU.js";import"./x-DYtz6Ltq.js";import"./popover-4w86Qqpo.js";import"./overlay-anchored-DhzWt9uS.js";import"./numeric-defaults-C8oNDY07.js";import"./TooltipProvider-Bno8PfHx.js";import"./safePolygon-DjsTR0Er.js";import"./useFocus-Bkq_s6j5.js";import"./FloatingPortalLite-teBaMVlI.js";import"./usePositioner-D0---_eA.js";import"./DirectionContext-AQHfue0C.js";import"./PopoverPopup-Dfgniih9.js";import"./useTriggerFocusGuards-ldflM93s.js";import"./useTriggerSwitchTransition-Cok1XpS2.js";import"./useAnchoredPopupScrollLock-VY8vASk1.js";import"./ToolbarRootContext-ZWHe_QFf.js";import"./PreviewCardPopup-BqMKVkuQ.js";import"./use-group-length-C8UvTkxS.js";import"./useTranslation-C7Fq8AaE.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
