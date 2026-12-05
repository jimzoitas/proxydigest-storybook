import{j as o,r}from"./iframe-DcPVRLWG.js";/* empty css                      */import{B as v}from"./button-DqdCBH9J.js";import{I as x}from"./input-CQq67zBV.js";import{M as h}from"./modal-core-DwNYSkjS.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Do7JIufJ.js";import"./useRender-BFlx-M0E.js";import"./useRenderElement-Baj7A0pb.js";import"./Indicator-3pBzqCow.js";import"./cn-a2cGjBH1.js";import"./Button-CNtyPkBJ.js";import"./useButton-DsWEQIJG.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DFR3iL9d.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-k1fhymLJ.js";import"./createLucideIcon-KKRSwvXJ.js";import"./field-presentation-CRablSzl.js";/* empty css                    */import"./composed-surface-DcwFzvtp.js";import"./dialog-vM8P8f8V.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BoHTc4Oi.js";import"./overlay-events-BVDdIlKk.js";import"./as-child-button-BUPgRLAe.js";import"./AlertDialogTrigger-D_T5HYwP.js";import"./DialogTrigger-C_HmVb7u.js";import"./useOpenInteractionType-Cyp8fYRy.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DXgMq4XY.js";import"./useOnMount-DML1pOTm.js";import"./useAnimationFrame-Cun99bIU.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CYMdD0fB.js";import"./index-oRPpOSet.js";import"./index-CxcTo7k2.js";import"./reason-parts-CeM8lilA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CggajhVj.js";import"./with-selector-jyuf6-Fm.js";import"./useValueAsRef-BciXDpMY.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BXbvlzAR.js";import"./useOpenChangeComplete-pGQVvX9R.js";import"./useTransitionStatus-C5Q1yv0C.js";import"./useValueChanged-BSpjO7-X.js";import"./store-BiUkNWLf.js";import"./useBaseUiId-DCqOlR3G.js";import"./composite-DrRmP47D.js";import"./inertValue-CXH197JU.js";import"./usePopupHandleStore-X3Ghh_EK.js";import"./DialogRoot-DsQXz7WI.js";import"./x-CTNNoA2C.js";import"./popover-TKq5QniW.js";import"./overlay-anchored-DRx1VXBE.js";import"./numeric-defaults-DiayYBSE.js";import"./TooltipProvider-jq8su1Qo.js";import"./safePolygon-BYyKYhw3.js";import"./useFocus-3pnslwY0.js";import"./FloatingPortalLite-CUB-YLZP.js";import"./usePositioner-C79yHmbp.js";import"./DirectionContext-Dy8AeHa4.js";import"./PopoverPopup-owxNfMzx.js";import"./useTriggerFocusGuards-ikjPkeQL.js";import"./useTriggerSwitchTransition-BdzUUHeN.js";import"./useAnchoredPopupScrollLock-BH04mKe9.js";import"./ToolbarRootContext-B_AXxVbg.js";import"./PreviewCardPopup-B8UbpgJW.js";import"./use-group-length-OoytbTsn.js";import"./useTranslation-jubcTiBO.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
