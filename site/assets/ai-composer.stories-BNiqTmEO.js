import{j as e,r as m}from"./iframe-EhZ2EXND.js";import{A as v,a as B,b as C}from"./ai-composer-gU3OtwKG.js";import{P as R,a as E,b as k}from"./prompt-input-D2T0l8yW.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-xI3OHnpD.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BXA1qEC9.js";import"./indicator-DCx5w0fK.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Dou3fiEi.js";import"./useButton-Byj8YCa6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D2stK-Tz.js";import"./useRenderElement-C2ZhU_H_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C32Z0NM7.js";import"./createLucideIcon-BnKsvRgh.js";import"./square-CInWalmY.js";import"./arrow-up-BDGIHB88.js";import"./select-Bf3nmYty.js";/* empty css                    */import"./chevron-down-C-ESw2xx.js";import"./floating-BNEmHnI0.js";import"./check-CcoHfIvb.js";import"./icon-D6Hon4K5.js";import"./SelectSeparator-H1SYGySV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CbTCNJ3i.js";import"./reason-parts-d16WPuxj.js";import"./FloatingRootStore-DnMDPQp2.js";import"./useOpenChangeComplete-DaYkeSFx.js";import"./index-O8OuFb0B.js";import"./index-D-Wgo6up.js";import"./useAnimationFrame-eh4myq2r.js";import"./useOnMount-DXWZEn5k.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BuSrID_r.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D7Kdv4yB.js";import"./with-selector-CmkYO6pU.js";import"./useTimeout-DtXaRXCc.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BqHFLrUV.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CeOk_cwI.js";import"./useValueAsRef-DOE9wSPE.js";import"./useSetFieldFocused-BY2Xg4Tp.js";import"./useBaseUiId-DOk-gDSu.js";import"./getPseudoElementBounds-BJmF0DRm.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CfK0CWse.js";import"./useOpenInteractionType-B810tntv.js";import"./useTypeahead-BPL76ihc.js";import"./inertValue-jxTtwpYZ.js";import"./CompositeList-DNnlCa87.js";import"./useCompositeListItem-Bdf36Wjn.js";import"./usePositioner-DNgDPqw6.js";import"./DirectionContext-DuKD887B.js";import"./useAnchoredPopupScrollLock-CmVoEnv1.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CD_qaQOa.js";import"./composite-DrRmP47D.js";import"./CSPContext-BTPpIItq.js";import"./sparkles-CsV_Agk2.js";import"./text-C5x7o0J_.js";import"./useRender-Cbky6-8l.js";import"./paperclip-C6zcF2l8.js";import"./plus-CJfz-hQT.js";import"./book-open-DLjKD0k9.js";import"./book-Dzi5zDfm.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-C8cPkF6U.js";import"./TooltipProvider-Ba5BdzhN.js";import"./store-9LquNHEg.js";import"./safePolygon-CAjSLD8X.js";import"./useFocus-CPF4HUeF.js";import"./usePopupHandleStore-MHNftCxu.js";import"./FloatingPortalLite-Dc9zwNOI.js";import"./textarea-DP4C3I1_.js";import"./menu-parts-BsRTxN8i.js";import"./chevron-right-ClKw2Lxc.js";import"./circle-BoC_9S7Q.js";import"./MenuSubmenuTrigger-D5lWqaHD.js";import"./useTriggerSwitchTransition-Cx_ghXrh.js";import"./getHighlightReason-C0dLIN-p.js";import"./Separator-JMAOTbjq.js";import"./input-bW9s71MA.js";import"./Input-FKLQhsD9.js";import"./MenuList-DB6PpBrk.js";import"./CompositeItem-DuKx5s4G.js";import"./useCompositeItem-DcTVvmne.js";import"./useTriggerFocusGuards-C5KvvuOD.js";import"./filter-C3irZ_kB.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-iYRUglid.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
