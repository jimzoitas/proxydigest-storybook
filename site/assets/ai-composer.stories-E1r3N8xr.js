import{j as e,r as m}from"./iframe-8giiUca0.js";import{A as v,a as B,b as C}from"./ai-composer-Cd5Dks1s.js";import{P as R,a as E,b as k}from"./prompt-input-KGZLWOlS.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-Br6qwkmP.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CN1zMHH9.js";import"./indicator-g4GNcmnQ.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-CnTbqqkM.js";import"./useButton-Dltlc5pp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CNHB_QkI.js";import"./useRenderElement-D871uJlz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BfLcYm-7.js";import"./createLucideIcon-DLX_PaVS.js";import"./square-B4gqcTRu.js";import"./arrow-up-DRKHtJJC.js";import"./select-CIZBSxii.js";/* empty css                    */import"./chevron-down-Dwd1B8Rc.js";import"./floating-BNEmHnI0.js";import"./check-B7nA2GIN.js";import"./icon-WxbYb_hP.js";import"./SelectSeparator-D_XQTppr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BefAiS8y.js";import"./reason-parts-DwrMxe_0.js";import"./FloatingRootStore-C_THYSha.js";import"./useOpenChangeComplete-Sb7yyW82.js";import"./index-BfjHTeGT.js";import"./index-DYdBnIKW.js";import"./useAnimationFrame-BN2mE4s4.js";import"./useOnMount-f8jPDTbI.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-D_jgBNT6.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-g1UMCjhE.js";import"./with-selector-DyKZ7KoU.js";import"./useTimeout-CiOKA0Ow.js";import"./useTransitionStatus-D-9MVNkT.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CtGa3i2K.js";import"./useValueAsRef-Bh5pCAVJ.js";import"./useSetFieldFocused-BBk-Elnk.js";import"./useBaseUiId-DEDWg-gg.js";import"./getPseudoElementBounds-BQQ7ObRX.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B_kPolvw.js";import"./useOpenInteractionType-0cRJHwuN.js";import"./useTypeahead-BSZLNcQ8.js";import"./inertValue-BPCpLSM2.js";import"./CompositeList-C2hBMqaR.js";import"./useCompositeListItem-DPiI0iq-.js";import"./usePositioner-DeEWtE75.js";import"./DirectionContext-CTx26Nb_.js";import"./useAnchoredPopupScrollLock-Otx8BCOV.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DN3yprNd.js";import"./composite-DrRmP47D.js";import"./CSPContext-DfsbnbxS.js";import"./sparkles-no6UWXNV.js";import"./text-DhFBcPd4.js";import"./tooltip-BALOlr7L.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-Dsee6Lul.js";import"./store-CQQCkQ3M.js";import"./safePolygon-BMko0zK9.js";import"./useFocus-DFQsOQV6.js";import"./usePopupHandleStore-DN6nhIYI.js";import"./FloatingPortalLite-CClgXSJp.js";import"./useRender-7qcEVVOd.js";import"./paperclip-6AEQYawo.js";import"./plus-BQ2b-4pe.js";import"./book-open-BsL2NM4J.js";import"./book-BZbbCpg6.js";import"./textarea-DzOi79jN.js";import"./menu-parts-BjK08W5b.js";import"./chevron-right-BJQBj4h2.js";import"./circle-BYzuN2pf.js";import"./MenuSubmenuTrigger-DeRlqB4P.js";import"./useTriggerSwitchTransition-BkemYK7G.js";import"./getHighlightReason-Ds3NjlO2.js";import"./Separator-Yp28yfdk.js";import"./input-DVQoUWaf.js";import"./Input-DJ08VEr1.js";import"./MenuList-DwK6mynw.js";import"./CompositeItem-B_8F5kQJ.js";import"./useCompositeItem-H6AzSSrN.js";import"./useTriggerFocusGuards-DfGEweRa.js";import"./filter-dr_OlPg2.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-We6lOnf7.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
