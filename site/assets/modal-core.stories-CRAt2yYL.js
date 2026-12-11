import{j as o,r}from"./iframe-BhTdOXay.js";/* empty css                      */import{B as v}from"./button-DuGA3wcP.js";import{I as x}from"./input-DAmLFSuK.js";import{M as h}from"./modal-core-BxiwAX8F.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Gb0_Ysq7.js";import"./useRender-DPFrHNgR.js";import"./useRenderElement-Bt62cZ9x.js";import"./Indicator-l3FsVQrG.js";import"./cn-a2cGjBH1.js";import"./Button-DBTuoguq.js";import"./useButton-Ca47kTRb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-C9zIA7pC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-D6PdVabT.js";import"./createLucideIcon-CNLlmQGS.js";import"./field-presentation-Cqj6iN63.js";/* empty css                    */import"./composed-surface-DwrypeS6.js";import"./dialog-2BQs3AND.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-C3NzObkL.js";import"./overlay-events-DrIHnH8Q.js";import"./as-child-button-C44jYA9O.js";import"./AlertDialogTrigger-1ACQYfu4.js";import"./DialogTrigger-B-H74ObW.js";import"./useOpenInteractionType-DDMTQ3rG.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-Z6fnq025.js";import"./useOnMount-DhxQIUvQ.js";import"./useAnimationFrame-Pw_rBXOU.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-Cw2VHcQt.js";import"./index-DzfwPJdV.js";import"./index-CMlDtfUH.js";import"./reason-parts-C80QYobX.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BVEqcn9x.js";import"./with-selector-DG45o2oZ.js";import"./useValueAsRef-CdE3VXAA.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Ck48OMQw.js";import"./useOpenChangeComplete-BRYPtP3k.js";import"./useTransitionStatus-DYy0cioq.js";import"./useValueChanged-DSZJ1gQS.js";import"./store-CNSgobkO.js";import"./useBaseUiId-EgZJ7mry.js";import"./composite-DrRmP47D.js";import"./inertValue-DlDoBd2B.js";import"./usePopupHandleStore-CSpJo-8r.js";import"./DialogRoot-CMOrlok-.js";import"./x-CWHlucSh.js";import"./popover-CrMZHyuJ.js";import"./overlay-anchored-CtUdkUUv.js";import"./numeric-defaults-ob1_9KxY.js";import"./TooltipProvider-DQ-pHRUR.js";import"./safePolygon-2Cu5j1ul.js";import"./useFocus-C9mmEl9c.js";import"./FloatingPortalLite-DuWOgxci.js";import"./usePositioner-1uiI30TG.js";import"./DirectionContext-D4PhCBTN.js";import"./PopoverPopup-B8XpuQnB.js";import"./useTriggerFocusGuards-DGynlWKy.js";import"./useTriggerSwitchTransition-CHiA9Y2f.js";import"./useAnchoredPopupScrollLock-CoKh4zCa.js";import"./ToolbarRootContext-CQSg6Siy.js";import"./PreviewCardPopup-QVdFsUyU.js";import"./use-group-length-yAXaiClf.js";import"./useTranslation-DI67iuQz.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
