import{j as a}from"./iframe-cUeDJAr2.js";/* empty css                      */import{u as d,q as l}from"./store-Bbk0o-dD.js";import{B as v}from"./button-BB7pGImu.js";import{A as c}from"./autosave-status-CZX-YDqh.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CFTShGO1.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-C1EQn6xM.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-3RbKs2wL.js";import"./createLucideIcon-DCsXxUry.js";import"./scale-D6uK9lzj.js";import"./flask-conical-Bdu18CU4.js";import"./square-pen-AKFB_sQ-.js";import"./index-BaUW4kHG.js";import"./index-UQslKhgj.js";import"./index-BG32Knqh.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Y70U-CMB.js";import"./useRender-CxL-d4V7.js";import"./useRenderElement-DNbPAAoI.js";import"./Indicator-BbYi3nk6.js";import"./cn-a2cGjBH1.js";import"./Button-Dfw5bQCY.js";import"./useButton-30pBve5G.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-9rIukrrn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BmsJM-Vn.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-DtrANTTz.js";import"./ReactStore-dSll8RvR.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B_gu3GQp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C_sFRVaS.js";import"./with-selector-CE_dftTa.js";import"./FloatingRootStore-CPkGuuNc.js";import"./useOpenChangeComplete-B-S_ik-r.js";import"./useAnimationFrame-D-Ebw1lw.js";import"./useOnMount-D4k0xYOx.js";import"./useTimeout-DexAlhkd.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BjoSMSyW.js";import"./store-C3GQbM0i.js";import"./useValueAsRef-B6OAFcUn.js";import"./useBaseUiId-DQRWrl4_.js";import"./safePolygon-CYnsCWJI.js";import"./useFocus-5l3zUP2a.js";import"./usePopupHandleStore-BGwXFo5L.js";import"./FloatingPortalLite-B_b8JIPy.js";import"./usePositioner-Df8_mUkM.js";import"./DirectionContext-DHzQF5c-.js";import"./ProxyLoader-DTnnKWGn.js";import"./numeric-defaults-Cin2B-GS.js";import"./useTranslation-CAS4HJXs.js";import"./circle-check-CTgOO8m1.js";import"./circle-alert-D34S1i12.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ht={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
