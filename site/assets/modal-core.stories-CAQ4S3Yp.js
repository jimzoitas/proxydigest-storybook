import{j as o,r}from"./iframe-BJPhTSVj.js";/* empty css                      */import{B as v}from"./button-Cg-MuvAa.js";import{I as x}from"./input-Bfmdy_uI.js";import{M as h}from"./modal-core-Dzgxq4hr.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Drp2yGi9.js";import"./useRender-Cs-Hjgoe.js";import"./useRenderElement-C3-wVARa.js";import"./Indicator-BaNhYaNR.js";import"./cn-a2cGjBH1.js";import"./Button-BLN0ALyu.js";import"./useButton-DXs3YpkN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-oPjJkccr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DBaXsoiy.js";import"./createLucideIcon-CH0PnAE3.js";import"./field-presentation-D8FEGRSx.js";/* empty css                    */import"./composed-surface-eKKwjbWN.js";import"./dialog-DMAl08t2.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-C1kYkoPa.js";import"./overlay-events-BSBiraut.js";import"./as-child-button-C8JXihFp.js";import"./AlertDialogTrigger-IE6w2pFl.js";import"./DialogTrigger-R1UQyWC3.js";import"./useOpenInteractionType-BdEbghJ0.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BChmvQ44.js";import"./useOnMount-Dxorz7qB.js";import"./useAnimationFrame-DSEFFSA4.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CU6rNl4v.js";import"./index-Cwryxs7i.js";import"./index-Dw4PVXox.js";import"./reason-parts-AyFcZmhC.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BX9w6pgK.js";import"./with-selector-tnsxTcxS.js";import"./useValueAsRef-DU5ViY2x.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CO-ezAg_.js";import"./useOpenChangeComplete-CIZis-_p.js";import"./useTransitionStatus-C3AGCTBL.js";import"./useValueChanged-DA8EmtLD.js";import"./store-CrTFbota.js";import"./useBaseUiId-BDhvD_JV.js";import"./composite-DrRmP47D.js";import"./inertValue-DMgehDWc.js";import"./usePopupHandleStore-BjSNhxX6.js";import"./DialogRoot-CKhopS1T.js";import"./x-DiRzJh_C.js";import"./popover-Cp2KHAr2.js";import"./overlay-anchored-150Ig__P.js";import"./numeric-defaults-BaDIK_fA.js";import"./TooltipProvider-BVVNTlo_.js";import"./safePolygon-1RJdt3bi.js";import"./useFocus-DKQPRMwK.js";import"./FloatingPortalLite-aCBjGBjr.js";import"./usePositioner-QTRGItTu.js";import"./DirectionContext-ByosEJuG.js";import"./PopoverPopup-Hxi0FgL0.js";import"./useTriggerFocusGuards-CU7syQZY.js";import"./useTriggerSwitchTransition-B1imS0ED.js";import"./useAnchoredPopupScrollLock-BLsQlJus.js";import"./ToolbarRootContext-WOg6MjJL.js";import"./PreviewCardPopup-Du04eRw9.js";import"./use-group-length-Dk3_uei2.js";import"./useTranslation-Ckr9LGnr.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
