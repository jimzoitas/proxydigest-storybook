import{j as o,r}from"./iframe-0dJlRYZZ.js";/* empty css                      */import{B as v}from"./button-CpHBDeAH.js";import{I as x}from"./input-BYhZsbmS.js";import{M as h}from"./modal-core-COvVGRrS.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B3SIkUMr.js";import"./useRender-CR5RJLhi.js";import"./useRenderElement-CtfoaApe.js";import"./Indicator-nX8V-88i.js";import"./cn-a2cGjBH1.js";import"./Button-BTwk_0Wm.js";import"./useButton-BrDcSRri.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BUmkl9W7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CHPRFdzp.js";import"./createLucideIcon-CVjIjz0e.js";import"./field-presentation-qE0Gn61q.js";/* empty css                    */import"./composed-surface-BDAdGkEQ.js";import"./dialog-C9CMUb1V.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-C-NgP0KO.js";import"./overlay-events-CRfTX8N5.js";import"./as-child-button-DT9ZGg5U.js";import"./AlertDialogTrigger-H3HUClE6.js";import"./DialogTrigger-DEHJhpjW.js";import"./useOpenInteractionType-BF_2Daej.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-9B4iuANR.js";import"./useOnMount-C0VX5Oeu.js";import"./useAnimationFrame-CmnxM63w.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CQrjhIGv.js";import"./index-DS8CI1yP.js";import"./index-D8-ZDdEu.js";import"./reason-parts-Crp4-T2R.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BW83Wz31.js";import"./with-selector--FgN9Yh9.js";import"./useValueAsRef-BSZ2Tzyv.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Cgbg79qz.js";import"./useOpenChangeComplete-CorKjXWM.js";import"./useTransitionStatus-CnMSzv5o.js";import"./useValueChanged-CcyQFOIq.js";import"./store-DEZ7v_so.js";import"./useBaseUiId-w07AeG6P.js";import"./composite-DrRmP47D.js";import"./inertValue-CcvJbnC8.js";import"./usePopupHandleStore-gn5uD9Tq.js";import"./DialogRoot-C4hd3h-_.js";import"./x-oZaE4Y8G.js";import"./popover-DQWW4yHJ.js";import"./overlay-anchored-CF8e8Fag.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-DFCcIL8q.js";import"./safePolygon-DhbdgVEQ.js";import"./useFocus-D15sRn4d.js";import"./FloatingPortalLite-C20-Omii.js";import"./usePositioner-DVoHLx5w.js";import"./DirectionContext-BLqdx_EC.js";import"./PopoverPopup-wQLt2AC3.js";import"./useTriggerFocusGuards-DKe4CezV.js";import"./useTriggerSwitchTransition-BWQXb8SB.js";import"./useAnchoredPopupScrollLock-DnkG7W_m.js";import"./ToolbarRootContext-BcOlzUwA.js";import"./PreviewCardPopup-jKHlwRBj.js";import"./use-group-length-YL8oUfPm.js";import"./useTranslation-Clinlfny.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
