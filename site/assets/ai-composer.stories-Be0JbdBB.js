import{j as e,r as m}from"./iframe-DgB6_TQn.js";import{A as v,a as B,b as C}from"./ai-composer-Gmh656kV.js";import{P as R,a as E,b as k}from"./prompt-input-h9-c5s-H.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-BTlgkMLF.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BYpy7_0f.js";import"./indicator-USmZh3Rc.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-CeAO5RHw.js";import"./useButton-CMZIgM82.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dc0UGiSO.js";import"./useRenderElement-L_-yD4f7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DW3M_S2k.js";import"./createLucideIcon-CtGtz6aO.js";import"./square-D_s3pHyr.js";import"./arrow-up-C2rLSlqM.js";import"./select-DNXTRpmW.js";/* empty css                    */import"./chevron-down-DwkO4O8b.js";import"./floating-BNEmHnI0.js";import"./check-0JizNWcx.js";import"./icon-BLk1cj99.js";import"./SelectSeparator-C9X8SIT0.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-18Cf40U6.js";import"./reason-parts-Cw7sl8gW.js";import"./FloatingRootStore-Djryj_2k.js";import"./useOpenChangeComplete-BVDd5HP9.js";import"./index-DK8n_Vxq.js";import"./index-Pet-nxD3.js";import"./useAnimationFrame-SQxk_Z1v.js";import"./useOnMount-BgM4xoak.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-SLjl9BE6.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CSF73IXJ.js";import"./with-selector-BNsFD6wy.js";import"./useTimeout-DppTVTR8.js";import"./useTransitionStatus-CLHSlF_w.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-TRCF0x9O.js";import"./useValueAsRef-3Oslc7er.js";import"./useSetFieldFocused-jYYjCnrA.js";import"./useBaseUiId-3pqkkew4.js";import"./getPseudoElementBounds-B0hDVwYn.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-X3I7t8G5.js";import"./useOpenInteractionType-D1pORXKQ.js";import"./useTypeahead-Wisip1Hv.js";import"./inertValue-DgcyocPg.js";import"./CompositeList-D4xYTYXZ.js";import"./useCompositeListItem-C_ZjTxPm.js";import"./usePositioner-BEY3sxSO.js";import"./DirectionContext-35IpxPxF.js";import"./useAnchoredPopupScrollLock-CV6L1F3n.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-B1wa5CWY.js";import"./composite-DrRmP47D.js";import"./CSPContext-BiohOGZd.js";import"./sparkles-B-mqO01y.js";import"./text-CrBg1pKr.js";import"./tooltip-BVIk_caE.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-nxcAsF1S.js";import"./store-Er4ncidu.js";import"./safePolygon-fv21I3f9.js";import"./useFocus-f93FTCpx.js";import"./usePopupHandleStore-Cqg31e2n.js";import"./FloatingPortalLite-DgVVKKJJ.js";import"./useRender-puqXFuZz.js";import"./paperclip-CCDky1nX.js";import"./plus-A4OfPrc0.js";import"./book-open-BbHqz997.js";import"./book-DYaRkMr3.js";import"./textarea-CqJtEr3n.js";import"./menu-parts-BqGXPZrj.js";import"./chevron-right-fMfPw--1.js";import"./circle-hgjDkmk3.js";import"./MenuSubmenuTrigger-Dglkm_ds.js";import"./useTriggerSwitchTransition-Bs4Y7QFx.js";import"./getHighlightReason-B967WPgH.js";import"./Separator-M6CQoVNw.js";import"./input-BiAjyKzS.js";import"./Input-C5E6aLg4.js";import"./MenuList-OCH00hec.js";import"./CompositeItem-DHlMeld-.js";import"./useCompositeItem-DEuxNx7j.js";import"./useTriggerFocusGuards-Dgxd4b-R.js";import"./filter-CiA7zzkJ.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-C2qnjJRK.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
