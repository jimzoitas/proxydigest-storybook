import{j as o,r}from"./iframe-CBFBASTT.js";/* empty css                      */import{B as v}from"./button-CGZBP7Ks.js";import{I as x}from"./input-B5f9oxuK.js";import{M as h}from"./modal-core-CY7QLSgn.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CpcNcIR8.js";import"./useRender-Dl2fNLBo.js";import"./useRenderElement-D0RNHffh.js";import"./Indicator-BShSLZyX.js";import"./cn-a2cGjBH1.js";import"./Button-7ZP8TOii.js";import"./useButton-C7LhZ1wn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Coo2ZGp-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DaAvVsAs.js";import"./createLucideIcon-CLSovulM.js";import"./field-presentation-D4V_DdlC.js";/* empty css                    */import"./composed-surface-1XyRYV2f.js";import"./dialog-BqK92j7S.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DSnhe484.js";import"./overlay-events-BdxYU0Rt.js";import"./as-child-button-DEnazYjz.js";import"./AlertDialogTrigger-LQZGB9xh.js";import"./DialogTrigger-nL2Ju6hg.js";import"./useOpenInteractionType-CAj_N_Zk.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-7RhhU_wR.js";import"./useOnMount-sxZUuf2z.js";import"./useAnimationFrame-CI5C8O8l.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-ByXrNI9n.js";import"./index-DkjV9x0V.js";import"./index-C0LP1Lar.js";import"./reason-parts-Db9EcnzK.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DX_AmNoy.js";import"./with-selector-DRq93-o4.js";import"./useValueAsRef-O51JXI4l.js";import"./FloatingRootStore-B_lrpcYk.js";import"./useOpenChangeComplete-D7HkGxRA.js";import"./useTransitionStatus-BlrcH0f8.js";import"./useValueChanged-BLDkH38B.js";import"./store-eSj2gryD.js";import"./useBaseUiId-WLWqp5mb.js";import"./composite-DrRmP47D.js";import"./inertValue-DYqCGM5y.js";import"./usePopupHandleStore-DZSTibqD.js";import"./DialogRoot-BQ2M0FJ5.js";import"./x-ClNCIP4W.js";import"./popover-CMZP2ThT.js";import"./overlay-anchored-B1IehC2u.js";import"./numeric-defaults-Vreoz46H.js";import"./TooltipProvider-CcigYuOh.js";import"./safePolygon-jC_8czbS.js";import"./useFocus-egyOfxpG.js";import"./FloatingPortalLite-cQ3o8bat.js";import"./usePositioner-DS4RpLp3.js";import"./DirectionContext-GW0Lu9Zd.js";import"./PopoverPopup-B2CX1NIa.js";import"./useTriggerFocusGuards-OA6r1LJc.js";import"./useTriggerSwitchTransition-CncJfZgm.js";import"./useAnchoredPopupScrollLock-ZkkGPjVM.js";import"./ToolbarRootContext-B8ycHO8G.js";import"./PreviewCardPopup-LW2l0G0C.js";import"./use-group-length-CmefRxpw.js";import"./useTranslation-Bfb2UJ9U.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
