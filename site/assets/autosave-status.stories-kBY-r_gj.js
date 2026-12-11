import{j as a}from"./iframe-D4Z_QVOC.js";/* empty css                      */import{u as d,o as l}from"./store-ot661N9q.js";import{B as v}from"./button-BeOMe5nx.js";import{A as c}from"./autosave-status-a8FJPxoK.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-0QOJh-EF.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-C6qOgzp2.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-PlyAY4YO.js";import"./createLucideIcon-0muDr7jN.js";import"./scale-JmMutgsD.js";import"./flask-conical-BJ5jV3Jk.js";import"./square-pen-BEcanWd4.js";import"./index-DhU-DojF.js";import"./index-CTjm8N94.js";import"./index-CF6xIeiT.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C_e7S_P8.js";import"./useRender-DYCvlQVo.js";import"./useRenderElement-DVXTYfHt.js";import"./Indicator-Ck382tUo.js";import"./cn-a2cGjBH1.js";import"./Button-DyJI_Esu.js";import"./useButton-DoVOswW6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-ad5M-GzO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BnfVTYp5.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-pSsUf5wy.js";import"./ReactStore-zPf1nMn1.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CR-pBi9O.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-COkd6Jbr.js";import"./with-selector-DdDHNCsu.js";import"./FloatingRootStore-Bl9MoNzA.js";import"./useOpenChangeComplete-DAApeOQq.js";import"./useAnimationFrame-BV_rAwTi.js";import"./useOnMount-BYwP8m6E.js";import"./useTimeout-BuYKcg7G.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BQqR8Qdn.js";import"./store-BcLBnOlM.js";import"./useValueAsRef-CnoJ6eq3.js";import"./useBaseUiId-CkWcwYAh.js";import"./safePolygon-Djl-6QE9.js";import"./useFocus-DyP9rj5w.js";import"./usePopupHandleStore--yVF43V-.js";import"./FloatingPortalLite-DjJq45Xc.js";import"./usePositioner-DPldLzcN.js";import"./DirectionContext-ffBhbEfr.js";import"./ProxyLoader-Dtzdg5cp.js";import"./numeric-defaults-RYMSUR0g.js";import"./useTranslation-CLbHrTEI.js";import"./circle-check-DB4oJGIT.js";import"./circle-alert-1x9YyDsp.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ht={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
