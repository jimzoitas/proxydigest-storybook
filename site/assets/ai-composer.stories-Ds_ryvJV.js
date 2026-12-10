import{j as e,r as m}from"./iframe-D3pIidsu.js";import{A as v,a as B,b as C}from"./ai-composer-CwfndO9s.js";import{P as R,a as E,b as k}from"./prompt-input-DfkdNvSh.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-C9UaoLMY.js";import"./preload-helper-PPVm8Dsz.js";import"./button-vcCGTOO1.js";import"./indicator-DtOFa8ze.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-C9V10iXR.js";import"./useButton-C5blknwS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Df5ZU16Z.js";import"./useRenderElement-BvM6FtnP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-D03f2t27.js";import"./createLucideIcon-I5Bt1XBP.js";import"./square-C6I85aYT.js";import"./arrow-up-CPrHy-vT.js";import"./select-DwT8xqz3.js";/* empty css                    */import"./chevron-down-CaJvMKbt.js";import"./floating-BNEmHnI0.js";import"./check-C8trVWtI.js";import"./icon-CBf0_GoY.js";import"./SelectSeparator-D4OzD_Mx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CwrgcJSb.js";import"./reason-parts-ChcS7rda.js";import"./FloatingRootStore-BNdwPbyW.js";import"./useOpenChangeComplete-DXbFiLUa.js";import"./index-BTRuPAwt.js";import"./index-C47OQs3e.js";import"./useAnimationFrame-0aJsgPJ2.js";import"./useOnMount-B-Y30Gqm.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Bit35Lzj.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-tAmYmQso.js";import"./with-selector-BbsTUqys.js";import"./useTimeout-tlnq5QSv.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D_bPRChf.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-b7R0k2is.js";import"./useValueAsRef-KBKeBDVy.js";import"./useLabelableId-DBMpliK5.js";import"./useBaseUiId-DJFmhM5g.js";import"./getPseudoElementBounds-DVWTeY0c.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-ChjeA-Va.js";import"./useOpenInteractionType-CoqEDSmK.js";import"./useTypeahead-BJUS3eG4.js";import"./inertValue-Cv1ZIFWW.js";import"./CompositeList-Cs43YqIk.js";import"./useCompositeListItem-DEC_uWyG.js";import"./usePositioner-BpnMWLA4.js";import"./DirectionContext-CK7Y1UEa.js";import"./useAnchoredPopupScrollLock-t0FESje1.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Dr3hjLiJ.js";import"./composite-DrRmP47D.js";import"./CSPContext-DLjWFvNj.js";import"./sparkles-puOj7X_X.js";import"./text-BzQFKucu.js";import"./useRender-KrWdzQwH.js";import"./plus-DC9T6XI0.js";import"./book-open-CpGTvVNv.js";import"./book-BgOzMUPj.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-BkyWSmRa.js";import"./TooltipProvider-c75YCsZk.js";import"./store-ymxBurwk.js";import"./safePolygon-BPffhyW_.js";import"./useFocus-DbIkiuxd.js";import"./usePopupHandleStore-DzOc4F9l.js";import"./FloatingPortalLite-C4EFydJQ.js";import"./textarea-BD73Knue.js";import"./menu-parts-D3ga2csM.js";import"./chevron-right-iADw00Mk.js";import"./circle-Dzz7AP57.js";import"./MenuSubmenuTrigger-DMTgiGsc.js";import"./useTriggerSwitchTransition-BWlY7EYr.js";import"./getHighlightReason-CJmbaRVM.js";import"./Separator-CQ6GQnCw.js";import"./input-DzVqBX_U.js";import"./Input-D2a6xPU4.js";import"./MenuList-D56w7dDP.js";import"./CompositeItem-4XIdPNvQ.js";import"./useCompositeItem-sLD0Sts_.js";import"./useTriggerFocusGuards-DtNvbKeR.js";import"./filter-DcMo6niG.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-qY2jlYI6.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
