import{j as e,r as m}from"./iframe-BShXrneM.js";import{A as v,a as B,b as C}from"./ai-composer-CsjbNgWJ.js";import{P as R,a as E,b as k}from"./prompt-input-B91rd2Er.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-BjU9MBrg.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DIeiS19v.js";import"./indicator-T0DrY_gm.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DXBuRcX5.js";import"./useButton-Dc0Vk7TR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DVYm4xjf.js";import"./useRenderElement-DuMzNHJd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-8FhFwU7C.js";import"./createLucideIcon-_ylqrHef.js";import"./square-D7PfvKn4.js";import"./arrow-up-ClfSdbzk.js";import"./select-BEv7Dci-.js";/* empty css                    */import"./chevron-down-fRPNAHuw.js";import"./floating-BNEmHnI0.js";import"./check-d5vx4Kzv.js";import"./icon-R8WwtxCO.js";import"./SelectSeparator-BiLOn0V_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-ggE16abb.js";import"./reason-parts-BdeZAc8Z.js";import"./FloatingRootStore-BM1xKx_d.js";import"./useOpenChangeComplete-DzRKlkcP.js";import"./index-By73rpy1.js";import"./index-wyukhVK-.js";import"./useAnimationFrame-CJbIQ794.js";import"./useOnMount-DeHNLZXd.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DsYUZiZV.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1ncqkaL.js";import"./with-selector-DRuf0M_r.js";import"./useTimeout-DzScB44P.js";import"./useTransitionStatus-CxXVoRn0.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BcHCQBmm.js";import"./useValueAsRef-DesQEiyj.js";import"./useSetFieldFocused-W33P2VTE.js";import"./useBaseUiId-8nHb-tA0.js";import"./getPseudoElementBounds-MI6RcmCd.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Cp5AqgY1.js";import"./useOpenInteractionType-CfWyHij6.js";import"./useTypeahead-Kh9CueTa.js";import"./inertValue-DXlS1rkW.js";import"./CompositeList-B8wwYarY.js";import"./useCompositeListItem-BbhaLl3w.js";import"./usePositioner-HsSXM_wV.js";import"./DirectionContext-XpQRyNOS.js";import"./useAnchoredPopupScrollLock-CcxPpN17.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-YQaKc-RT.js";import"./composite-DrRmP47D.js";import"./CSPContext-9jQ1jqRe.js";import"./sparkles-N3pKd9X-.js";import"./text-C4VVSmyM.js";import"./tooltip-CXBSA5A8.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CTBnjZT4.js";import"./store-CrdniPdT.js";import"./safePolygon-DxBAJ0Jh.js";import"./useFocus-By52VOKD.js";import"./usePopupHandleStore-DkH66gze.js";import"./FloatingPortalLite-BnpSq7C0.js";import"./useRender-u0gAJH20.js";import"./paperclip-BHBJfYeK.js";import"./plus-D5eo6E_N.js";import"./book-open-BVPzPPwz.js";import"./book-BS871XXx.js";import"./textarea-BgoymSp0.js";import"./menu-parts-D74nF-8C.js";import"./chevron-right-CuHJ0Nka.js";import"./circle-BnL98BIT.js";import"./MenuSubmenuTrigger-COYoBJ6-.js";import"./useTriggerSwitchTransition-B50ryPDu.js";import"./getHighlightReason-CUGR4LCO.js";import"./Separator-DSld3x-W.js";import"./input-DCQnA2em.js";import"./Input-WdJ5WTwh.js";import"./MenuList-C_tQUBoF.js";import"./CompositeItem-C0v8_wzw.js";import"./useCompositeItem-Bl2j2nvW.js";import"./useTriggerFocusGuards-BpiAKEsc.js";import"./filter-D6xm1nni.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-IajBIZ4E.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
