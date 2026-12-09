import{j as e,r as m}from"./iframe-DDT88iIZ.js";import{A as v,a as B,b as C}from"./ai-composer-DU3qRr64.js";import{P as R,a as E,b as k}from"./prompt-input-Wc5RNGrk.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-CprcYeHm.js";import"./preload-helper-PPVm8Dsz.js";import"./button-ImFhPqHC.js";import"./indicator-fLj3BIA4.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BgPbtWdw.js";import"./useButton-BTHJ9Uqz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BU4kciyt.js";import"./useRenderElement-BZiJ8cBy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-6kXwZNgi.js";import"./createLucideIcon-B_Xo-fA6.js";import"./square-BYEZe5Zi.js";import"./arrow-up-BTg6Vp6j.js";import"./select-kogjiYfZ.js";/* empty css                    */import"./chevron-down-Dsk1YT4U.js";import"./floating-BNEmHnI0.js";import"./check-BUeY7m5_.js";import"./icon-B6XkUWpW.js";import"./SelectSeparator-DuEICJ_W.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-kvvFd53V.js";import"./reason-parts-C_VyUy3l.js";import"./FloatingRootStore-DU60aK0p.js";import"./useOpenChangeComplete-CbykOToQ.js";import"./index-CFm10fmk.js";import"./index-DdJjd34m.js";import"./useAnimationFrame-BSQ1FKdA.js";import"./useOnMount-C_tVLBcM.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BdYFZJ6w.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BKCQigt7.js";import"./with-selector-D2y06o5l.js";import"./useTimeout-BP45pN49.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BU6wEtgA.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C14UIdF2.js";import"./useValueAsRef-BKVIEiJz.js";import"./useLabelableId-Dicj2jS4.js";import"./useBaseUiId-Dc3HFIRV.js";import"./getPseudoElementBounds-DWT1dNZ0.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C4LJ5bvt.js";import"./useOpenInteractionType-CWhb5Her.js";import"./useTypeahead-Dt1k_1pC.js";import"./inertValue-C1MPw_ao.js";import"./CompositeList-C1bHAtFv.js";import"./useCompositeListItem-DNu-MNZd.js";import"./usePositioner-BnYpP8vq.js";import"./DirectionContext-B45wjjnR.js";import"./useAnchoredPopupScrollLock-B5Af92DO.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DVxIzyOh.js";import"./composite-DrRmP47D.js";import"./CSPContext-DX0JzqzZ.js";import"./sparkles-CKV1MVn3.js";import"./text-Bcaybo5d.js";import"./useRender-DcwzUVpo.js";import"./plus-DJ5yHxi_.js";import"./book-open-D_Mtlry5.js";import"./book-CX62Xsj5.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-CMJN634Y.js";import"./TooltipProvider-B0fCc_sk.js";import"./store-rzJJ-zvm.js";import"./safePolygon-8yYSJDdc.js";import"./useFocus-BfV9h6GZ.js";import"./usePopupHandleStore-CxgbYVcW.js";import"./FloatingPortalLite-B9m4p6tN.js";import"./textarea-CF2CdlUS.js";import"./menu-parts-sJpaaLZJ.js";import"./chevron-right-BJWjYYkC.js";import"./circle-O1y2tQWR.js";import"./MenuSubmenuTrigger-BEPaFXS8.js";import"./useTriggerSwitchTransition-F2ao2Qcc.js";import"./getHighlightReason-DgxEk1P-.js";import"./Separator-JtdI0ZL-.js";import"./input-BbALcSbP.js";import"./Input-Ft1fHrik.js";import"./MenuList-BLwkICHk.js";import"./CompositeItem-B1y1w9hv.js";import"./useCompositeItem-CWpI0KEm.js";import"./useTriggerFocusGuards-C5CJv6lC.js";import"./filter-Csv_fQeu.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DLxd4Iv7.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    isSubmitting: true,
    fill: "gradient"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <HomeControlsExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const overlays = within(canvasElement.ownerDocument.body);
    const message = canvas.getByRole("textbox", {
      name: "Message"
    });
    const send = canvas.getByRole("button", {
      name: labels.send
    });
    await expect(send).toBeDisabled();
    await userEvent.type(message, "Draft a recipe");
    await expect(send).toBeEnabled();
    // Portable stories run without a rendered stylesheet in jsdom.
    if (canvasElement.ownerDocument.fonts) {
      await expect(getComputedStyle(send).backgroundImage).toContain("linear-gradient(");
    }
    await userEvent.click(canvas.getByRole("button", {
      name: "Attach files"
    }));
    await expect(await overlays.findByRole("menuitem", {
      name: "Upload a file"
    })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    const select = canvas.getByRole("combobox", {
      name: "Select an agent"
    });
    await userEvent.click(select);
    await userEvent.click(await overlays.findByRole("option", {
      name: "Regulatory"
    }));
    await expect(select).toHaveTextContent("Regulatory");
    await expect(message).toHaveValue("Draft a recipe");
    await userEvent.click(send);
    const stop = await canvas.findByRole("button", {
      name: labels.stop
    });
    await expect(message).toHaveValue("");
    await userEvent.click(stop);
    await expect(canvas.getByRole("button", {
      name: labels.send
    })).toBeDisabled();
  }
}`,...b.parameters?.docs?.source}}};const Bt=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Bt as __namedExportsOrder,ht as default};
