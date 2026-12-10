import{j as o,r}from"./iframe-BOeViK3F.js";/* empty css                      */import{B as v}from"./button-CT7844Rp.js";import{I as x}from"./input-DFv0RsGo.js";import{M as h}from"./modal-core-DrwX13oi.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Bj95RXaa.js";import"./useRender-DHS8OZvd.js";import"./useRenderElement-CunoHyVm.js";import"./Indicator-BgGh7oT7.js";import"./cn-a2cGjBH1.js";import"./Button-DbLw-6Za.js";import"./useButton-u_f0FtJ1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BWamCV5m.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Cs7xFb2i.js";import"./createLucideIcon-CnpZjl7h.js";import"./field-presentation-CXM5guLK.js";/* empty css                    */import"./composed-surface-2h1yTMv7.js";import"./dialog-BV3rX4vd.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-D7jr_o__.js";import"./overlay-events-CqLvtqRl.js";import"./as-child-button-CInJR-hV.js";import"./AlertDialogTrigger-Rq8kR_Dv.js";import"./DialogTrigger-Do7fbuxy.js";import"./useOpenInteractionType-BfmA0C81.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-D_AVHOK7.js";import"./useOnMount-CNo1-Rxv.js";import"./useAnimationFrame-DhG3GlBo.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-D_vRC_4r.js";import"./index-EhnpiE3I.js";import"./index-BLA9hec2.js";import"./reason-parts-DJ6yU_Kx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BKmzl7DZ.js";import"./with-selector-iPJOBHOF.js";import"./useValueAsRef-B52oWguO.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-D09T-XRi.js";import"./useOpenChangeComplete-DJzH64cT.js";import"./useTransitionStatus-DtgshQTz.js";import"./useValueChanged-PJHAD-Tr.js";import"./store-DTE3N7o8.js";import"./useBaseUiId-BtN52xcA.js";import"./composite-DrRmP47D.js";import"./inertValue-CNgW5Qnh.js";import"./usePopupHandleStore-C18nUEdA.js";import"./DialogRoot-BfyjiTpc.js";import"./x-DUIzNqsq.js";import"./popover-BhIEsuNk.js";import"./overlay-anchored-cijCEVFC.js";import"./numeric-defaults-CmUSL4q5.js";import"./TooltipProvider-zPAvEE7P.js";import"./safePolygon-Cibno8HQ.js";import"./useFocus-Bg9Wm5bs.js";import"./FloatingPortalLite-BiS6jvvx.js";import"./usePositioner-BD5FmkfV.js";import"./DirectionContext--eRjRrIC.js";import"./PopoverPopup-psCsgXs2.js";import"./useTriggerFocusGuards-tYlPl1Ne.js";import"./useTriggerSwitchTransition-QxGbXwZy.js";import"./useAnchoredPopupScrollLock-BmIWICKo.js";import"./ToolbarRootContext-C_OomFCv.js";import"./PreviewCardPopup-CyphVQhl.js";import"./use-group-length-BJdGVeZi.js";import"./useTranslation-DjswYjcp.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
