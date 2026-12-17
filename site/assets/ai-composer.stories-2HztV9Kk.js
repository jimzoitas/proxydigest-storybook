import{j as e,r as m}from"./iframe-8tNZV8IJ.js";import{A as v,a as B,b as C}from"./ai-composer-DOlu846A.js";import{P as R,a as E,b as k}from"./prompt-input-BIaBwVhV.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-CCJGYzRn.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DaCi0a2h.js";import"./indicator-DuHTUw6w.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BjJUZJw9.js";import"./useButton-DnIU5dO5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-jgCkyva-.js";import"./useRenderElement-GtHj1aqf.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DwPUxxCi.js";import"./createLucideIcon-1Q_U0Jfj.js";import"./square-JiwnqBzD.js";import"./arrow-up-I5snO8t0.js";import"./select-BC_JfUpD.js";/* empty css                    */import"./chevron-down-MeuRWg0T.js";import"./floating-BNEmHnI0.js";import"./check-CHdgUAEW.js";import"./icon-Baxzv26w.js";import"./SelectSeparator-DBL_n-Hi.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-Cqoucet6.js";import"./reason-parts-Cov85E2v.js";import"./FloatingRootStore-DPh5OKxh.js";import"./useOpenChangeComplete-BQbYMbwR.js";import"./index-BF185eGC.js";import"./index-Uahv2QxO.js";import"./useAnimationFrame-Bmkl5miu.js";import"./useOnMount-B6MmVUgy.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BwT4M5AB.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DrI51PYI.js";import"./with-selector-CmbLLg-f.js";import"./useTimeout-B4N2b5wq.js";import"./useTransitionStatus-Bo_ZJ5Th.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled--Xpa4s09.js";import"./useValueAsRef-ouEAwrOB.js";import"./useSetFieldFocused-BGLc2Rec.js";import"./useBaseUiId-D3pNkOp5.js";import"./getPseudoElementBounds-BdAQ6DNt.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-uttbOMba.js";import"./useOpenInteractionType-6R1xiEIV.js";import"./useTypeahead-Dgj0bhF8.js";import"./inertValue-DPIwG_Iq.js";import"./CompositeList-Bttj1zuf.js";import"./useCompositeListItem-Do23ei9r.js";import"./usePositioner-dEnW9z9o.js";import"./DirectionContext-Dwvp0TYC.js";import"./useAnchoredPopupScrollLock-CKQKZbjZ.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-B4FmVHvK.js";import"./composite-DrRmP47D.js";import"./CSPContext-CWsFeGbf.js";import"./sparkles-zB_sikKc.js";import"./text-CXW6gkAe.js";import"./tooltip-Druj-IEC.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DRdS6M30.js";import"./store-BBC9MQ9Z.js";import"./safePolygon-Vtnds-sq.js";import"./useFocus-DVmavEY1.js";import"./usePopupHandleStore-BhwDj0Kx.js";import"./FloatingPortalLite-ColoJukl.js";import"./useRender-C6wwvMOj.js";import"./paperclip-DvnNJAHO.js";import"./plus-B2f1gf41.js";import"./book-open-sU9KGQON.js";import"./book-CpqhHcfQ.js";import"./textarea-DfjM4xDS.js";import"./menu-parts-DCYyYAJC.js";import"./chevron-right-DoIdqbFL.js";import"./circle-SBNFeyMh.js";import"./MenuSubmenuTrigger-DTySo8aV.js";import"./useTriggerSwitchTransition-CaRLWTPa.js";import"./getHighlightReason-xm-E_sNp.js";import"./Separator-DfS-JKbi.js";import"./input-k18j9RhQ.js";import"./Input-oVe9Ajtm.js";import"./MenuList-DRcYUTch.js";import"./CompositeItem-BdwPspjr.js";import"./useCompositeItem-BlIZX4jf.js";import"./useTriggerFocusGuards-DeKKQi9N.js";import"./filter-dmX97LSk.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CtT0WsK9.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
