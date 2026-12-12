import{j as o,r}from"./iframe-C0FoCR23.js";/* empty css                      */import{B as v}from"./button-CpRHoWvN.js";import{I as x}from"./input-OXizZoBD.js";import{M as h}from"./modal-core-DqTjAOgL.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-qEagNQNu.js";import"./useRender-CHekLByJ.js";import"./useRenderElement-LdMBvxG8.js";import"./Indicator-BXLSYbXG.js";import"./cn-a2cGjBH1.js";import"./Button-CB3pVdVx.js";import"./useButton-B8ldOkwA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-9Cz8U2Jd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B7E07ZtJ.js";import"./createLucideIcon-BP6UKf71.js";import"./field-presentation-DU98w2y4.js";/* empty css                    */import"./composed-surface-DMTUvKMt.js";import"./dialog-DrLG0vbv.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CtqK7gMb.js";import"./overlay-events-IRfI-WCh.js";import"./as-child-button-BUaBVQi6.js";import"./AlertDialogTrigger-zh58JANp.js";import"./DialogTrigger-Bp4qRIX6.js";import"./useOpenInteractionType-CVIWsn84.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-f5oL63Jw.js";import"./useOnMount-CjDUf5-J.js";import"./useAnimationFrame-DckN7Ta8.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-C0Bt12Mg.js";import"./index-tTU760mz.js";import"./index-BPI728ZT.js";import"./reason-parts-i4KFnwWP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D6ZIvLhH.js";import"./with-selector-CRj0LiTC.js";import"./useValueAsRef-BZPVKsRP.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-D6L7QTWB.js";import"./useOpenChangeComplete-tTqqSdGP.js";import"./useTransitionStatus-ChjcFEAw.js";import"./useValueChanged-DCuN7M9F.js";import"./store-DWB34Ue3.js";import"./useBaseUiId-rxctyMXS.js";import"./composite-DrRmP47D.js";import"./inertValue-BNwmayEt.js";import"./usePopupHandleStore-DSxjXeZP.js";import"./DialogRoot-Bg76Pgvu.js";import"./x-CZxCILb6.js";import"./popover-BD4IM8WC.js";import"./overlay-anchored-vvuTOg2T.js";import"./numeric-defaults-RYMSUR0g.js";import"./TooltipProvider-ojRlM9Jc.js";import"./safePolygon-OefaWxfa.js";import"./useFocus-Tw_aDOyg.js";import"./FloatingPortalLite-DGZvxhR_.js";import"./usePositioner-fwCiRTTv.js";import"./DirectionContext-ZGFRAgLY.js";import"./PopoverPopup-MKl54pH4.js";import"./useTriggerFocusGuards-0mqDESPO.js";import"./useTriggerSwitchTransition-Bd2D0eGd.js";import"./useAnchoredPopupScrollLock-DuNs-rIv.js";import"./ToolbarRootContext-C3P40KXp.js";import"./PreviewCardPopup-AkOXIcyn.js";import"./use-group-length-_PFebIDN.js";import"./useTranslation-C0DSir4d.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
