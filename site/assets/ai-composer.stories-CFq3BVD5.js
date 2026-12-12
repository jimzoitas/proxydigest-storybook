import{j as e,r as m}from"./iframe-C0FoCR23.js";import{A as v,a as B,b as C}from"./ai-composer-DSLZOZXl.js";import{P as R,a as E,b as k}from"./prompt-input-C6ptuQKI.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-BGA2BRWi.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CQN4k63E.js";import"./indicator-BrdNjjeE.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-CB3pVdVx.js";import"./useButton-B8ldOkwA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-9Cz8U2Jd.js";import"./useRenderElement-LdMBvxG8.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B7E07ZtJ.js";import"./createLucideIcon-BP6UKf71.js";import"./square-Bzxtqbk-.js";import"./arrow-up-gMnmuybK.js";import"./select-DMDA_oVZ.js";/* empty css                    */import"./chevron-down-C7kpSwJp.js";import"./floating-BNEmHnI0.js";import"./check-C6awMkdt.js";import"./icon-COkEdrfh.js";import"./SelectSeparator-DSyaR_ml.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BS3xgoTK.js";import"./reason-parts-i4KFnwWP.js";import"./FloatingRootStore-D6L7QTWB.js";import"./useOpenChangeComplete-tTqqSdGP.js";import"./index-tTU760mz.js";import"./index-BPI728ZT.js";import"./useAnimationFrame-DckN7Ta8.js";import"./useOnMount-CjDUf5-J.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-C0Bt12Mg.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D6ZIvLhH.js";import"./with-selector-CRj0LiTC.js";import"./useTimeout-f5oL63Jw.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-ChjcFEAw.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DIziqihj.js";import"./useValueAsRef-BZPVKsRP.js";import"./useSetFieldFocused-DPP5jq6G.js";import"./useBaseUiId-rxctyMXS.js";import"./getPseudoElementBounds-CGNswzXg.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DCuN7M9F.js";import"./useOpenInteractionType-CVIWsn84.js";import"./useTypeahead-eceANoXl.js";import"./inertValue-BNwmayEt.js";import"./CompositeList-BbPzFpdR.js";import"./useCompositeListItem-COcl45DI.js";import"./usePositioner-fwCiRTTv.js";import"./DirectionContext-ZGFRAgLY.js";import"./useAnchoredPopupScrollLock-DuNs-rIv.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-C3P40KXp.js";import"./composite-DrRmP47D.js";import"./CSPContext-DksbFtR4.js";import"./sparkles-BJJFqhXq.js";import"./text-BmgRrjbg.js";import"./useRender-CHekLByJ.js";import"./paperclip-D02A71cs.js";import"./plus-DLVmCXkZ.js";import"./book-open-7EltxiQa.js";import"./book-CCuM-v78.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-yG6hghk-.js";import"./TooltipProvider-ojRlM9Jc.js";import"./store-DWB34Ue3.js";import"./safePolygon-OefaWxfa.js";import"./useFocus-Tw_aDOyg.js";import"./usePopupHandleStore-DSxjXeZP.js";import"./FloatingPortalLite-DGZvxhR_.js";import"./textarea-BMMf6-Ix.js";import"./menu-parts-BpTxk3NW.js";import"./chevron-right-BJblbOul.js";import"./circle-Bipz2gdE.js";import"./MenuSubmenuTrigger-B1GU2v9G.js";import"./useTriggerSwitchTransition-Bd2D0eGd.js";import"./getHighlightReason-B12lTi8H.js";import"./Separator-Cup4E402.js";import"./input-C3CMIQLK.js";import"./Input-CB5zzjEF.js";import"./MenuList-D8D6PWFr.js";import"./CompositeItem-DA13TRKx.js";import"./useCompositeItem-ugilFICC.js";import"./useTriggerFocusGuards-0mqDESPO.js";import"./filter-gbvRKsQ-.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DpKj2-Ek.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
