import{j as o,r}from"./iframe-C_NajCmv.js";/* empty css                      */import{B as v}from"./button-CAZpDB33.js";import{I as x}from"./input-D_b0SzEp.js";import{M as h}from"./modal-core-BvXhsRHb.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BWZkYnoK.js";import"./useRender-BljVlRtP.js";import"./useRenderElement-Oky_yZGk.js";import"./Indicator-BjOqzFMH.js";import"./cn-a2cGjBH1.js";import"./Button-BS5N4hD0.js";import"./useButton-BfMGQ_qT.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Bj64rDrn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-EaYISQpa.js";import"./createLucideIcon-ByL-zeXo.js";import"./field-presentation-vpeWAS0s.js";/* empty css                    */import"./composed-surface-DhuvslDQ.js";import"./dialog-C1MUGbD4.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DTFbNRvp.js";import"./overlay-events-CT-Ih2KT.js";import"./as-child-button-CgUH1-1W.js";import"./AlertDialogTrigger-DkHTEYug.js";import"./DialogTrigger-BsMhXNG2.js";import"./useOpenInteractionType-CZGIxFvd.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-D1FrifUv.js";import"./useOnMount-C2vAr-ka.js";import"./useAnimationFrame-Bz7C0rTf.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-AoiImyjh.js";import"./index-CS6ffT-t.js";import"./index-VV9ZD8Pt.js";import"./reason-parts-j7CBh-oR.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CcbTaWZo.js";import"./with-selector-DZhfx1XJ.js";import"./useValueAsRef-QHKzMfH4.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Bvjnv4X8.js";import"./useOpenChangeComplete-Dh_an8cN.js";import"./useTransitionStatus-C31eigT1.js";import"./useValueChanged-Ckbowpbr.js";import"./store-B0fGSfLv.js";import"./useBaseUiId-D_BajZXG.js";import"./composite-DrRmP47D.js";import"./inertValue-DsPTeTQ3.js";import"./usePopupHandleStore-BP_EayYV.js";import"./DialogRoot-DNquqssm.js";import"./x-BYt69wnI.js";import"./popover-DdSUXk7F.js";import"./overlay-anchored-D3Zts6NB.js";import"./numeric-defaults-RYMSUR0g.js";import"./TooltipProvider-BRIhHmOY.js";import"./safePolygon-BDTHIObP.js";import"./useFocus-RQnf9PLX.js";import"./FloatingPortalLite-Db8jg2R2.js";import"./usePositioner-CSs8aGmG.js";import"./DirectionContext-sU5yFv96.js";import"./PopoverPopup-7VIGOUE8.js";import"./useTriggerFocusGuards-DQ522134.js";import"./useTriggerSwitchTransition-ilO0ZESH.js";import"./useAnchoredPopupScrollLock-5OtsMAjx.js";import"./ToolbarRootContext-kLoJlMCJ.js";import"./PreviewCardPopup-BYwby8Fl.js";import"./use-group-length-iHOWXoNs.js";import"./useTranslation-BpiV2z6-.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
