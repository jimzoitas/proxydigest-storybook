import{j as e,r as m}from"./iframe-D0h-Lk4s.js";import{A as v,a as B,b as C}from"./ai-composer-BUV8U2j1.js";import{P as R,a as E,b as k}from"./prompt-input-7FGNCtk8.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-CJLxaEtj.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CCtwvQHY.js";import"./indicator-DtXvQqKd.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DKkDet09.js";import"./useButton-aMJKXEgi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-WUPvh0Ph.js";import"./useRenderElement-CcssmKdt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CAd1VABf.js";import"./createLucideIcon-DEfDk85x.js";import"./square-Pw5TnW8a.js";import"./arrow-up-DiZZ-Aj1.js";import"./select-BdoO8-Nj.js";/* empty css                    */import"./chevron-down-Djy4pqhD.js";import"./floating-BNEmHnI0.js";import"./check-CVOMYkmp.js";import"./icon-BFcXculn.js";import"./SelectSeparator-BqsnBt13.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-k0E2ttpu.js";import"./reason-parts-B6BVsKkQ.js";import"./FloatingRootStore-D3-k7Ed0.js";import"./useOpenChangeComplete-C_u2f84C.js";import"./index-DlAkHyxs.js";import"./index-D6OWfgnc.js";import"./useAnimationFrame-BPp2FDYA.js";import"./useOnMount-BICXmG-Z.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CEKYNXJ3.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-jyNHmt4r.js";import"./with-selector-DVTwv6Yk.js";import"./useTimeout-Btor2Azf.js";import"./useTransitionStatus-5hb4MVmn.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BQWaCWp_.js";import"./useValueAsRef-Bo2we98T.js";import"./useSetFieldFocused-COZbJbno.js";import"./useBaseUiId-DrfP4AgD.js";import"./getPseudoElementBounds-BOoQSA5M.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BNMBYvk0.js";import"./useOpenInteractionType-DPwnFgdW.js";import"./useTypeahead-DUxmc4tx.js";import"./inertValue-duMP58Pc.js";import"./CompositeList-C-BrJk4M.js";import"./useCompositeListItem-bDQPjaaA.js";import"./usePositioner-AqT4RiOE.js";import"./DirectionContext-BnhcD8W2.js";import"./useAnchoredPopupScrollLock-CcFKzSIT.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BbCPFjgj.js";import"./composite-DrRmP47D.js";import"./CSPContext-BhG1YVN9.js";import"./sparkles-CLv11WjE.js";import"./text-Bnc754cM.js";import"./tooltip-_VDcMCrS.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DIvrmUf8.js";import"./store-DhY9eeRQ.js";import"./safePolygon-D1IEBWj7.js";import"./useFocus-B7bu8aLY.js";import"./usePopupHandleStore-DvnCoRJv.js";import"./FloatingPortalLite-Dhbe8HFg.js";import"./useRender-DRV-Zd3B.js";import"./paperclip-D_CX--c0.js";import"./plus-CQWm5xMK.js";import"./book-open-C9BiOM77.js";import"./book-BAJXBlk8.js";import"./textarea-rGvDKg6Q.js";import"./menu-parts-COTfggT9.js";import"./chevron-right-CWxeyCV-.js";import"./circle-DndRbW_8.js";import"./MenuSubmenuTrigger-CXhcXKsD.js";import"./useTriggerSwitchTransition-dhvpGgup.js";import"./getHighlightReason-DIhLj7m3.js";import"./Separator-c_Drc1K0.js";import"./input-GrFQGVJg.js";import"./Input-DHjH0MSr.js";import"./MenuList-oIpWmWGU.js";import"./CompositeItem-Ba7vGxW2.js";import"./useCompositeItem-dNdYsHgr.js";import"./useTriggerFocusGuards-BG9-8u41.js";import"./filter-DniNVws9.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-D5seAktb.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
