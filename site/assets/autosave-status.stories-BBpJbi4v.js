import{j as a}from"./iframe-DYGtioNv.js";/* empty css                      */import{u as d,o as l}from"./store-DidLFVOI.js";import{B as v}from"./button-X03ApB4C.js";import{A as c}from"./autosave-status-OTXKTw03.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CyWqVQze.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-zAHnjv4x.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BJR3Te4b.js";import"./createLucideIcon-B30igjAy.js";import"./scale-B5ICycLe.js";import"./flask-conical-B5aed-SI.js";import"./square-pen-BVKrH86k.js";import"./index-DTG9qnIc.js";import"./index-CCW05IfG.js";import"./index-PRhq--oT.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DEgavJSF.js";import"./useRender-BbLL4HO0.js";import"./useRenderElement-DR3yhRnt.js";import"./Indicator-B3J7QFkt.js";import"./cn-a2cGjBH1.js";import"./Button-DJEJvCoY.js";import"./useButton-CZC1Taps.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BXLmo7rr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BjWcAAyD.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-X0oB4fQa.js";import"./ReactStore-CR3ggEkW.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DHJMwsQt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CGOFJCXM.js";import"./with-selector-BSskySs7.js";import"./FloatingRootStore-C3be6JX-.js";import"./useOpenChangeComplete-J8EMYJEZ.js";import"./useAnimationFrame-BSs2bGIB.js";import"./useOnMount-B-3VP2wt.js";import"./useTimeout-Do_ZeejS.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D_J_jPTp.js";import"./store-D_tAk4w5.js";import"./useValueAsRef-D7f4RCu5.js";import"./useBaseUiId-NKF3W0KO.js";import"./safePolygon-G0NNuTRR.js";import"./useFocus-Cr_RS8qW.js";import"./usePopupHandleStore-BUu457le.js";import"./FloatingPortalLite-DpXmVHVa.js";import"./usePositioner-BwrgRt0m.js";import"./DirectionContext-2P05GK62.js";import"./ProxyLoader-DGHfCHso.js";import"./numeric-defaults-RYMSUR0g.js";import"./useTranslation-CKumDcMe.js";import"./circle-check-DbKzz26g.js";import"./circle-alert-LbtllxqL.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ht={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "loading"
          }
        }
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "success"
          }
        }
      }
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "error"
          }
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <SaveJourney />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "loading"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saving…");
    await userEvent.click(canvas.getByRole("button", {
      name: "success"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saved");
    await userEvent.click(canvas.getByRole("button", {
      name: "error"
    }));
    const details = canvas.getByRole("button", {
      name: "Save failed. Show details"
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required");
    await userEvent.keyboard("{Escape}");
    await expect(details).toHaveFocus();
  }
}`,...s.parameters?.docs?.source}}};const _t=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,_t as __namedExportsOrder,Ht as default};
