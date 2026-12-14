import{j as o,r}from"./iframe-DqysyKgU.js";/* empty css                      */import{B as v}from"./button-DGi4SVGU.js";import{I as x}from"./input-CpKvP4Jv.js";import{M as h}from"./modal-core-Bf_zhcnB.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CHVFU_GA.js";import"./useRender-CVeT4MAM.js";import"./useRenderElement-BwAc4f20.js";import"./Indicator-BXeDQzrH.js";import"./cn-a2cGjBH1.js";import"./Button-CCcbkp62.js";import"./useButton-CVLyGkpJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Ctem3BXr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C33TzOET.js";import"./createLucideIcon-BmqEkrRq.js";import"./field-presentation-CfDKoUHP.js";/* empty css                    */import"./composed-surface-CNmETczB.js";import"./dialog-C7JS_DDG.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Dvq4D-NO.js";import"./overlay-events-tDrftSv-.js";import"./as-child-button-Dd2Lwn6L.js";import"./AlertDialogTrigger-DFgTNZPn.js";import"./DialogTrigger-CcHYP-JL.js";import"./useOpenInteractionType-D3PxL-SM.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BCua0deO.js";import"./useOnMount-DwVLf5U5.js";import"./useAnimationFrame-Cm-t9yFf.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CC-kT2WH.js";import"./index-B_5hGyID.js";import"./index-2LTfK-9M.js";import"./reason-parts-CL3gZYqn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CE8J6WAs.js";import"./with-selector-CnG-1beq.js";import"./useValueAsRef-_OXW-Tp4.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-B4k8gGW5.js";import"./useOpenChangeComplete-CLngVyGY.js";import"./useTransitionStatus-B-y59qjF.js";import"./useValueChanged-C79vUu3q.js";import"./store-Vi8CYh6Z.js";import"./useBaseUiId-B-N8Ci_0.js";import"./composite-DrRmP47D.js";import"./inertValue-Boy5lLn7.js";import"./usePopupHandleStore-BaNvO3-1.js";import"./DialogRoot-ZJ_CBeWO.js";import"./x-gFsi4VEo.js";import"./popover-B_J2wS1N.js";import"./overlay-anchored-C4TqI-_k.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-BZschEh9.js";import"./safePolygon-DUCwM5bW.js";import"./useFocus-EzpTrmwv.js";import"./FloatingPortalLite-CCshFx5h.js";import"./usePositioner-CB9gWms4.js";import"./DirectionContext-DjAW27GI.js";import"./PopoverPopup-eNV1RYqS.js";import"./useTriggerFocusGuards-BXSfVxRo.js";import"./useTriggerSwitchTransition-D61enqoM.js";import"./useAnchoredPopupScrollLock-CwW1EIZ9.js";import"./ToolbarRootContext-C098ft1g.js";import"./PreviewCardPopup-DK933nut.js";import"./use-group-length-C0yXfH8q.js";import"./useTranslation-BYiDQyBQ.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
