import{j as o,r}from"./iframe-LJEozY43.js";/* empty css                      */import{B as v}from"./button-puBKs0UR.js";import{I as x}from"./input-CSCI6lPU.js";import{M as h}from"./modal-core-BC45W-xA.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-wbB2Fa1C.js";import"./useRender-Df0Jv_VL.js";import"./useRenderElement-Co2KwXVL.js";import"./Indicator-pmvZgHL7.js";import"./cn-a2cGjBH1.js";import"./Button-DUpvFOrb.js";import"./useButton-CASrFK9P.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-E7CHOYlp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DRQQvWzG.js";import"./createLucideIcon-YTYhaGKu.js";import"./field-presentation-wN1Z-j6k.js";/* empty css                    */import"./composed-surface-ClNbgEnq.js";import"./dialog-HNVNOdYo.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-tfuqfaXs.js";import"./overlay-events-BLnaEGpK.js";import"./as-child-button-DB3YRV8r.js";import"./AlertDialogTrigger-DFLLWLYd.js";import"./DialogTrigger-Bg_HJe6e.js";import"./useOpenInteractionType-CwqusuH2.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BOe9QgIO.js";import"./useOnMount-CY5gKTBz.js";import"./useAnimationFrame-D5ZUIULg.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-3xhFi5CP.js";import"./index-BupiwI5b.js";import"./index-fxMz_jEA.js";import"./reason-parts-Dk1OIPUT.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-gPJEHsQv.js";import"./with-selector-BLsMEFPa.js";import"./useValueAsRef-BfEoZfqo.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BKPbHniG.js";import"./useOpenChangeComplete-DlzS8jFy.js";import"./useTransitionStatus-BMdrFcf-.js";import"./useValueChanged-lZxdCE1y.js";import"./store-D4tEbWxG.js";import"./useBaseUiId-qNGQFyYy.js";import"./composite-DrRmP47D.js";import"./inertValue-D4kbsgRb.js";import"./usePopupHandleStore-Ck5eYjaX.js";import"./DialogRoot-DpwJn3pZ.js";import"./x-fH1mAwnh.js";import"./popover-DLCpEM-C.js";import"./overlay-anchored-CJll62vk.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-D3N6-BU3.js";import"./safePolygon-BjOBlo91.js";import"./useFocus-DwbRY6r8.js";import"./FloatingPortalLite-BfO1Yfct.js";import"./usePositioner-Cs4eD9X2.js";import"./DirectionContext-B4w9uAJA.js";import"./PopoverPopup-pd89Q3iM.js";import"./useTriggerFocusGuards-BnxiOM9C.js";import"./useTriggerSwitchTransition-qgHJowol.js";import"./useAnchoredPopupScrollLock-DUC30x_k.js";import"./ToolbarRootContext-ZcDY0DQ-.js";import"./PreviewCardPopup-C8zkM7aW.js";import"./use-group-length-Dd1_3Dtl.js";import"./useTranslation-BmCmvF1T.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
