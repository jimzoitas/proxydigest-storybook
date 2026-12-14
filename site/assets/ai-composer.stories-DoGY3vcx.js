import{j as e,r as m}from"./iframe-C1Uw95A1.js";import{A as v,a as B,b as C}from"./ai-composer-Bdu5SxkW.js";import{P as R,a as E,b as k}from"./prompt-input-CENbbYTa.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-CfZVz4sL.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DF7BNeOR.js";import"./indicator-BE0P61KY.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DQ27z6V7.js";import"./useButton-BXGsF3da.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DrDra11v.js";import"./useRenderElement-BOUFbijY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DZecxWDn.js";import"./createLucideIcon-Behdp28i.js";import"./square-ENTxUlIh.js";import"./arrow-up-B3gYwkw5.js";import"./select-CaOMKm6T.js";/* empty css                    */import"./chevron-down-B99tFxzd.js";import"./floating-BNEmHnI0.js";import"./check-Ce7k_zFk.js";import"./icon-BRwHVv12.js";import"./SelectSeparator-Xg4pnoqE.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BXF2SJVz.js";import"./reason-parts-Da4ugyFp.js";import"./FloatingRootStore-B-qBMgBz.js";import"./useOpenChangeComplete-DprqEofd.js";import"./index-5uKgLwjo.js";import"./index-tgteNIpd.js";import"./useAnimationFrame-DjtJ4hrV.js";import"./useOnMount-DED4UvvB.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-dJDRFHGX.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D1xJF7LW.js";import"./with-selector-fInYX0zH.js";import"./useTimeout-X1k4Gz3G.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-AQJM7ORl.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B3qBPoFO.js";import"./useValueAsRef-5KZFP1tu.js";import"./useSetFieldFocused-DmUMuBtn.js";import"./useBaseUiId-BuWQ5Vuy.js";import"./getPseudoElementBounds-BrWefNlj.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B4564Drt.js";import"./useOpenInteractionType-9C5GqBLe.js";import"./useTypeahead-C-_OPSMq.js";import"./inertValue-DVYPDurk.js";import"./CompositeList-BPlJJpHB.js";import"./useCompositeListItem-CywxFNcW.js";import"./usePositioner-D_b19J2T.js";import"./DirectionContext-D6dMjFm_.js";import"./useAnchoredPopupScrollLock-DkAJP2Bf.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Bs73zPdF.js";import"./composite-DrRmP47D.js";import"./CSPContext-JB0zlFLo.js";import"./sparkles-DvvZTydW.js";import"./text-D7K9PXt7.js";import"./useRender-9fAATvTv.js";import"./paperclip-CRtyKDDN.js";import"./plus-DvTo3zpo.js";import"./book-open-CzZLIIz9.js";import"./book-Bp_zQjkE.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-CnJP36Cd.js";import"./TooltipProvider-D120D7IM.js";import"./store-BlZp5kJd.js";import"./safePolygon-2RqHnO7V.js";import"./useFocus-DUI3qUGN.js";import"./usePopupHandleStore-ChY8HIIl.js";import"./FloatingPortalLite-CFdDWx0K.js";import"./textarea-DIAq0fLO.js";import"./menu-parts-CjkftX-p.js";import"./chevron-right-DDfC18SR.js";import"./circle-BUlGTS4y.js";import"./MenuSubmenuTrigger-WxnQXzYW.js";import"./useTriggerSwitchTransition-CUVNWQcf.js";import"./getHighlightReason-B9SAyDNJ.js";import"./Separator-CmDtH0nJ.js";import"./input-Rt98FfU2.js";import"./Input-BsMvpyeA.js";import"./MenuList-DouvleTK.js";import"./CompositeItem-Cng758m0.js";import"./useCompositeItem-CPc3O8hi.js";import"./useTriggerFocusGuards-CUgCoOhb.js";import"./filter-B9PIA_rD.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-ByFtTW6t.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
