import{j as e,r as m}from"./iframe-Sl9476fi.js";import{A as v,a as B,b as C}from"./ai-composer-CmthtuNh.js";import{P as R,a as E,b as k}from"./prompt-input-DL-EFNLu.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-WLnU7jry.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BdIYt5yg.js";import"./indicator-C-6BDgV7.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-hFmAV1bL.js";import"./useButton-CZCHCmN7.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CGYThbgP.js";import"./useRenderElement-iv3Q1r-a.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BTc7HcIg.js";import"./createLucideIcon-csgJm7aA.js";import"./square-Des-h9dC.js";import"./arrow-up-0H2g02rX.js";import"./select-COBScSvX.js";/* empty css                    */import"./chevron-down-DcEMTeIS.js";import"./floating-BNEmHnI0.js";import"./check-DGN7QU5k.js";import"./icon-_juPSGJw.js";import"./SelectSeparator-CPBjClSR.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-D0LKMpu_.js";import"./reason-parts-B9pCebBR.js";import"./FloatingRootStore-CtjfhZcI.js";import"./useOpenChangeComplete-BZ6dLph7.js";import"./index-DVjkwZ4X.js";import"./index-BEXdnYXz.js";import"./useAnimationFrame-B9gPQ5y8.js";import"./useOnMount-CAwUTtqz.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-SnKmFjS4.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CGOeHwKr.js";import"./with-selector-DGzTtunV.js";import"./useTimeout-DUX0OJzL.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DKCQbbjj.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C24RHiaF.js";import"./useValueAsRef-CPUJB09u.js";import"./useSetFieldFocused-BiPr7spn.js";import"./useBaseUiId-BxhNJ_sG.js";import"./getPseudoElementBounds-DQ9elmuN.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BbeQgevO.js";import"./useOpenInteractionType-BgqBYdhZ.js";import"./useTypeahead-heWo3q_E.js";import"./inertValue-CwZijkGi.js";import"./CompositeList-Dn9Gt_M-.js";import"./useCompositeListItem-BgRL93eK.js";import"./usePositioner-BbABe8oX.js";import"./DirectionContext-CwW_PyxB.js";import"./useAnchoredPopupScrollLock-D1DMd1Va.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Cdlxx5gu.js";import"./composite-DrRmP47D.js";import"./CSPContext-BAEcfd2L.js";import"./sparkles-Cog36JR7.js";import"./text-Ce6Ztuqu.js";import"./useRender-DUuI_Ni7.js";import"./paperclip-DyxQKBTk.js";import"./plus-D2iKnZ4v.js";import"./book-open-CKfeWQeq.js";import"./book-DStQOB6v.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-LcFgv1NL.js";import"./TooltipProvider-DU5QkViz.js";import"./store-CC9ZXDn6.js";import"./safePolygon-DRzr7PIX.js";import"./useFocus-Ci1pRaMB.js";import"./usePopupHandleStore-Ci7fu452.js";import"./FloatingPortalLite-DZ_Bg_XR.js";import"./textarea-4GY8JXSu.js";import"./menu-parts-Df8eaLiS.js";import"./chevron-right-Cm-mmOG6.js";import"./circle-BQThjkV8.js";import"./MenuSubmenuTrigger-B9zpo0L3.js";import"./useTriggerSwitchTransition-CkVSMAoa.js";import"./getHighlightReason-CZWyHpJs.js";import"./Separator-DdG0eznx.js";import"./input-BOk2a_9i.js";import"./Input-DuTjONMS.js";import"./MenuList-CVTXnanQ.js";import"./CompositeItem-BS2GWRGS.js";import"./useCompositeItem-DrPaiCe_.js";import"./useTriggerFocusGuards-PrOldCol.js";import"./filter-zDxqIvsP.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-D4-GgstL.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
