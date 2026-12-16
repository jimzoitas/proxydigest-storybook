import{j as e,r as m}from"./iframe-Cq0FzqGP.js";import{A as v,a as B,b as C}from"./ai-composer-CpqUlkho.js";import{P as R,a as E,b as k}from"./prompt-input-DELn954T.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-DDfbuUjE.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Bh1bC8Ky.js";import"./indicator-BJhAf0j2.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-CzN5Yx34.js";import"./useButton-BRGtowih.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BzpyiqH4.js";import"./useRenderElement-CPc6_VJv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BFnZUhsr.js";import"./createLucideIcon-CPHZC6SH.js";import"./square-DUhlwn_L.js";import"./arrow-up-biv_gTC4.js";import"./select-pSW6EJiY.js";/* empty css                    */import"./chevron-down-Cz90F_PP.js";import"./floating-BNEmHnI0.js";import"./check-CxJCr3tE.js";import"./icon-BV6EXQ-H.js";import"./SelectSeparator-CAHDY3y5.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BNQ15yvR.js";import"./reason-parts--n9IShq8.js";import"./FloatingRootStore-CQ_Pa8k2.js";import"./useOpenChangeComplete-7y5DLATX.js";import"./index-DyMwBoYK.js";import"./index-8IVUTq3J.js";import"./useAnimationFrame-B4vwVrUK.js";import"./useOnMount-DJ79A94A.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-O1aeXhln.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-sTxiHb9N.js";import"./with-selector-C-CUhB3S.js";import"./useTimeout-4ELH1jn1.js";import"./useTransitionStatus-ByQ7zztp.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C6cIpFJY.js";import"./useValueAsRef-hTvDnzf6.js";import"./useSetFieldFocused-C44-zCas.js";import"./useBaseUiId-PS4GeQJ1.js";import"./getPseudoElementBounds-C_hqVYaa.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-0OV5UAxp.js";import"./useOpenInteractionType-DEVhWPCu.js";import"./useTypeahead-BeEkbh1A.js";import"./inertValue-CLjrn2Cg.js";import"./CompositeList-voR7JET7.js";import"./useCompositeListItem-LOf3FlHC.js";import"./usePositioner-DvVwYtcf.js";import"./DirectionContext-BrHa6tvj.js";import"./useAnchoredPopupScrollLock-BaqyOZ-S.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BmfC3WDZ.js";import"./composite-DrRmP47D.js";import"./CSPContext-DziFGLS2.js";import"./sparkles-DrymuVGI.js";import"./text-ATBHxF3j.js";import"./tooltip-sENSToaA.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-RqEpg4dk.js";import"./store-CaH_fJBa.js";import"./safePolygon-9Of2eB8S.js";import"./useFocus-BIqLJ8Jz.js";import"./usePopupHandleStore-CeGdPG9Y.js";import"./FloatingPortalLite-DycuOaRi.js";import"./useRender-yz0QPwAv.js";import"./paperclip-owa_f2kh.js";import"./plus-CsvZaHh0.js";import"./book-open-DwXAXUYA.js";import"./book-Bwl_8jei.js";import"./textarea-DckH0btk.js";import"./menu-parts-DIm1cZQB.js";import"./chevron-right-DH6SKP11.js";import"./circle-ButqzJfc.js";import"./MenuSubmenuTrigger-NfABaK4v.js";import"./useTriggerSwitchTransition-Cn7-Uv4v.js";import"./getHighlightReason-DA_Z9v0K.js";import"./Separator-CIoVlj7U.js";import"./input-APpQBwEo.js";import"./Input-_A0N22yw.js";import"./MenuList-Bit-KVm4.js";import"./CompositeItem-BLQ88fSO.js";import"./useCompositeItem-v3wmHjfv.js";import"./useTriggerFocusGuards-UGjgiXo7.js";import"./filter-Bdx-YfHW.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DnuEc5l_.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
