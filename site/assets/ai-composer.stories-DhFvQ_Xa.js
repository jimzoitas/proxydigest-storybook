import{j as e,r as m}from"./iframe-BsWaDHqt.js";import{A as v,a as B,b as C}from"./ai-composer-r7q7c7yl.js";import{P as R,a as E,b as k}from"./prompt-input-DuyLJFpx.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DcUBTfmo.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CV74HhFw.js";import"./indicator-Dt_aAk6j.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BN6Edcgj.js";import"./useButton-CSbK7IT3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D8yGS0D4.js";import"./useRenderElement-CvKsBIkS.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-D8zYGmHq.js";import"./createLucideIcon-BwWV958F.js";import"./square-DU-2lP2G.js";import"./arrow-up-lOcEulMl.js";import"./select-DT0buaiY.js";/* empty css                    */import"./chevron-down-DS2vjJ2I.js";import"./floating-BNEmHnI0.js";import"./check-Cj_xftQU.js";import"./icon-b6obNQsY.js";import"./SelectSeparator-CAseR09Z.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DTRn9tCJ.js";import"./reason-parts-DuLMboct.js";import"./FloatingRootStore-vwZhWK0l.js";import"./useOpenChangeComplete-CydM2L56.js";import"./index-DokLtWjg.js";import"./index-DCLdR4tR.js";import"./useAnimationFrame-Cho3v70D.js";import"./useOnMount-80rbhp9Y.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BZREs-q4.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BHp_Fndy.js";import"./with-selector-D63AQ2dE.js";import"./useTimeout-P-2zoOBN.js";import"./useTransitionStatus-D8NKz7cX.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Ha97C00z.js";import"./useValueAsRef-C9f1SXAP.js";import"./useSetFieldFocused-BxolmXdq.js";import"./useBaseUiId-DBUiQmlb.js";import"./getPseudoElementBounds-CqN28glv.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Coqvi3_Q.js";import"./useOpenInteractionType-CQWpJFJw.js";import"./useTypeahead-DmBzCkjY.js";import"./inertValue-luyojy8A.js";import"./CompositeList-hAHtTOt3.js";import"./useCompositeListItem-EW1xUIq6.js";import"./usePositioner-UbG21dYw.js";import"./DirectionContext-BntDsCmm.js";import"./useAnchoredPopupScrollLock-DdkZOW0v.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CxH35gsu.js";import"./composite-DrRmP47D.js";import"./CSPContext-DrQuHWkh.js";import"./sparkles-D-SRCTQ-.js";import"./text-neSd8S0U.js";import"./tooltip-DzF2DyZd.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DrVKTXAq.js";import"./store-CDd-jmt-.js";import"./safePolygon-BfUCPz2V.js";import"./useFocus-DlhggLb5.js";import"./usePopupHandleStore-DnL5LCl_.js";import"./FloatingPortalLite-CWv7SJL4.js";import"./useRender-CK7ouiCC.js";import"./paperclip-Dd6pEtQs.js";import"./plus-T3vmjfWs.js";import"./book-open-KxjIeNXq.js";import"./book-C2pdA9Qh.js";import"./textarea-DmT_c7Ho.js";import"./menu-parts-CohMkYNv.js";import"./chevron-right-LIvoIX-P.js";import"./circle-DdWnjH6N.js";import"./MenuSubmenuTrigger-BqUrRM8X.js";import"./useTriggerSwitchTransition-wNZG1PAF.js";import"./getHighlightReason-kwLLoTQT.js";import"./Separator-CUYXMB-R.js";import"./input-Eei1BfPS.js";import"./Input-BTDmGaIJ.js";import"./MenuList-CqaHkA2X.js";import"./CompositeItem-Dvaj1htg.js";import"./useCompositeItem-BOZOkZwv.js";import"./useTriggerFocusGuards-BIVFRsnt.js";import"./filter-CvLU4DS6.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DFKNHppa.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
