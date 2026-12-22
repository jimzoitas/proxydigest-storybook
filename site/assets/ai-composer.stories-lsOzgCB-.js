import{j as e,r as m}from"./iframe-jmFQHutx.js";import{A as v,a as B,b as C}from"./ai-composer-BsG2-F_p.js";import{P as R,a as E,b as k}from"./prompt-input-CjM6I4Tb.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-BPdnXxZo.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Dp_KxiPJ.js";import"./indicator-DIg-SdDw.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-xtY320Sr.js";import"./useButton-CKbX4LAa.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DxMMwgsQ.js";import"./useRenderElement-CODTPGFq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BQmadGm3.js";import"./createLucideIcon-BLXKHNAn.js";import"./square-DFJLhSw5.js";import"./arrow-up-BsFBEQO2.js";import"./select-D8cEeeo1.js";/* empty css                    */import"./chevron-down-BzDg-wOm.js";import"./floating-BNEmHnI0.js";import"./check-diDaertG.js";import"./icon-CDhVCtWL.js";import"./SelectSeparator-CgsIsLyi.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BWQhHKHP.js";import"./reason-parts-C4xdeIMg.js";import"./FloatingRootStore-2MDOTQOu.js";import"./useOpenChangeComplete-anrUjw-F.js";import"./index-UvRuwxXL.js";import"./index-0BKDRGN-.js";import"./useAnimationFrame-B0kBdADZ.js";import"./useOnMount-BVhOm4G9.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-aMHUcP0b.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CNq6Nyv2.js";import"./with-selector-CV_3rQAX.js";import"./useTimeout-uj98EjGm.js";import"./useTransitionStatus-D-d_mqDE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BkHtcEU_.js";import"./useValueAsRef-_g8ywxdU.js";import"./useSetFieldFocused-DXkXt9z3.js";import"./useBaseUiId-UPVEREkw.js";import"./getPseudoElementBounds-B0Kfg-ky.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-MlLv9_v_.js";import"./useOpenInteractionType-D9L-CpfJ.js";import"./useTypeahead-BKjnkyBV.js";import"./inertValue-D13Impme.js";import"./CompositeList-DDOLSJx2.js";import"./useCompositeListItem-BnOp8J4K.js";import"./usePositioner-BFYZgE4-.js";import"./DirectionContext-e1VoS9gl.js";import"./useAnchoredPopupScrollLock-Dm7HHpuF.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CDKOGhme.js";import"./composite-DrRmP47D.js";import"./CSPContext-BPAxe3m8.js";import"./sparkles-DqDgUIwp.js";import"./text-BgozeljB.js";import"./tooltip-B_1IlWoG.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CHsisWLV.js";import"./store-f1GVzL2E.js";import"./safePolygon-C5KIVaV9.js";import"./useFocus-P14a6kOn.js";import"./usePopupHandleStore-fCalczXA.js";import"./FloatingPortalLite-CnNppex3.js";import"./useRender-D0-s_E1H.js";import"./paperclip-CvQFkiN0.js";import"./plus-Br9R-uih.js";import"./book-open-C-7UsXSN.js";import"./book-CRxzytYO.js";import"./textarea-J41O52Kq.js";import"./menu-parts-ZaJINj6W.js";import"./chevron-right-Ct-iKXu5.js";import"./circle-CfnOG_vw.js";import"./MenuSubmenuTrigger-CbP1OxUd.js";import"./useTriggerSwitchTransition-3PXLLpUs.js";import"./getHighlightReason-Cj1iT117.js";import"./Separator-BccTGlkt.js";import"./input-7aCY61rO.js";import"./Input-UtKbvT1E.js";import"./MenuList-Bs7lX1lu.js";import"./CompositeItem-Cv4nWlsU.js";import"./useCompositeItem-D-CXo9sO.js";import"./useTriggerFocusGuards-BK7loaC1.js";import"./filter-CMBgtX9F.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-Boe1QMmH.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
