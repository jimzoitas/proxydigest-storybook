import{j as o,r}from"./iframe-DPQBYHbS.js";/* empty css                      */import{B as v}from"./button-uf4HFxZF.js";import{I as x}from"./input-BSy9WqLE.js";import{M as h}from"./modal-core-ClxSqn0-.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C6zjB93T.js";import"./useRender-D3cwkaeR.js";import"./useRenderElement-qZWeweWk.js";import"./Indicator-dszcsP0G.js";import"./cn-a2cGjBH1.js";import"./Button-0T4sRzOK.js";import"./useButton-MxsuoZcf.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D322mWzZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C_pw7FGh.js";import"./createLucideIcon-C57e4lWF.js";import"./field-presentation-BIthlAhp.js";/* empty css                    */import"./composed-surface-D3l1gxVz.js";import"./dialog-Dt8YtmaA.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Dbo734XG.js";import"./overlay-events-sOUeP5Nf.js";import"./as-child-button-CIZP673z.js";import"./AlertDialogTrigger-fLtSFaM-.js";import"./DialogTrigger-CwZ43_mO.js";import"./useOpenInteractionType-B2xHwNd1.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CCs1BOoq.js";import"./useOnMount-BEW4WygX.js";import"./useAnimationFrame-wjsbGGwh.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-gcuiBSpP.js";import"./index-DqjgsOZ5.js";import"./index-BXwVUhMj.js";import"./reason-parts-DDHw2apc.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Cr9sL6qu.js";import"./with-selector-DZhe0Sid.js";import"./useValueAsRef-DyCRRm18.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-D1idC2ml.js";import"./useOpenChangeComplete-CmvsLXTW.js";import"./useTransitionStatus-CRt7gWQj.js";import"./useValueChanged-Cb_wXTrx.js";import"./store-D0vkS8d2.js";import"./useBaseUiId-rGMvcBCx.js";import"./composite-DrRmP47D.js";import"./inertValue-DwC0a_SH.js";import"./usePopupHandleStore-4SqmwM2W.js";import"./DialogRoot-CTLdQS6L.js";import"./x-DTczj3Od.js";import"./popover-BzQeIjav.js";import"./overlay-anchored-DF307_MO.js";import"./numeric-defaults-BeRM348_.js";import"./TooltipProvider-CCiW8D64.js";import"./safePolygon-DK0Oaj4M.js";import"./useFocus-CUoReag_.js";import"./FloatingPortalLite-DAmhtDjD.js";import"./usePositioner-ESg4d9HL.js";import"./DirectionContext-DK6fXPio.js";import"./PopoverPopup-CTU6p0kT.js";import"./useTriggerFocusGuards-BOz5I_K-.js";import"./useTriggerSwitchTransition-DIkVRxnh.js";import"./useAnchoredPopupScrollLock-DqEn3KRR.js";import"./ToolbarRootContext-b6EqxUjk.js";import"./PreviewCardPopup-CH4LWQpu.js";import"./use-group-length-BfrcpaLC.js";import"./useTranslation-C4Iz2PKQ.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
