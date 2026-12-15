import{j as e,r as m}from"./iframe-CABWBNJJ.js";import{A as v,a as B,b as C}from"./ai-composer-GrtFAN8Y.js";import{P as R,a as E,b as k}from"./prompt-input-Bm9PqRx2.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-CURf_Tbo.js";import"./preload-helper-PPVm8Dsz.js";import"./button-1dmM_Mvc.js";import"./indicator-DGL-Evkv.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-CypmfD5F.js";import"./useButton-Cb1o8_Us.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-dXb7s1qA.js";import"./useRenderElement-B4OUdIAd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BuUaE-Oh.js";import"./createLucideIcon-nHkx2WRH.js";import"./square-BkRQKtUd.js";import"./arrow-up-4G7rMjjP.js";import"./select-B7MFsynu.js";/* empty css                    */import"./chevron-down-0ZtTINus.js";import"./floating-BNEmHnI0.js";import"./check-CgVadAqs.js";import"./icon-4Q4lMzfy.js";import"./SelectSeparator-DmyZE-hv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-Dwqr4rSY.js";import"./reason-parts-2RxhZprM.js";import"./FloatingRootStore-CCFuTK-2.js";import"./useOpenChangeComplete-Bnkl3SnV.js";import"./index-KTtcrzNB.js";import"./index-BnU8ud0Z.js";import"./useAnimationFrame-D3a1iALx.js";import"./useOnMount-BKDzpr95.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-ayxdL-Ve.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-TMGfJJei.js";import"./with-selector-C5gg8U4X.js";import"./useTimeout-ConwCPK_.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-ptGkVPVl.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BwOZYndq.js";import"./useValueAsRef-Cu0fAGb3.js";import"./useSetFieldFocused-DPIjTTny.js";import"./useBaseUiId-CL3npbao.js";import"./getPseudoElementBounds-Bzm1CwWo.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-cvcAyhTZ.js";import"./useOpenInteractionType-Dli4jmBN.js";import"./useTypeahead-CvOPJDhb.js";import"./inertValue-BMJ9cE67.js";import"./CompositeList-BAx2XzDQ.js";import"./useCompositeListItem-C8wpJpyt.js";import"./usePositioner-DbmJSybA.js";import"./DirectionContext-BGE9Fqoj.js";import"./useAnchoredPopupScrollLock-Nl86_n2g.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BCePEJgz.js";import"./composite-DrRmP47D.js";import"./CSPContext-DmrMTcBo.js";import"./sparkles-tF-Sm1jm.js";import"./text-DOS6yOtF.js";import"./useRender-DJrrL-5Q.js";import"./paperclip-a645NgGT.js";import"./plus-Cx18L84r.js";import"./book-open-H8_ZD1RR.js";import"./book-Da-tyqPf.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-C24mBLLG.js";import"./TooltipProvider-azsvAueC.js";import"./store-B37ooUgI.js";import"./safePolygon-Bql6VONy.js";import"./useFocus-DezC0KW5.js";import"./usePopupHandleStore-BDBRqwV5.js";import"./FloatingPortalLite-C4OzAQoG.js";import"./textarea-jcYaI9z2.js";import"./menu-parts-QmPhZFD6.js";import"./chevron-right-C8B6eSJO.js";import"./circle-BKGqx0vn.js";import"./MenuSubmenuTrigger-CffFAb7Z.js";import"./useTriggerSwitchTransition-J7ddkVaA.js";import"./getHighlightReason-2IHxhLwu.js";import"./Separator-BqHKRBAn.js";import"./input-DChMtmKi.js";import"./Input-CJ0L2qCt.js";import"./MenuList-C9iYO4hY.js";import"./CompositeItem-aOmfv7aA.js";import"./useCompositeItem-Cy85Zp62.js";import"./useTriggerFocusGuards-Bsup6K4y.js";import"./filter-BRoIjyLZ.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DZxic-dQ.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};const Ct=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Ct as __namedExportsOrder,Bt as default};
