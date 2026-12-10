import{j as a}from"./iframe-BHTM7ICb.js";/* empty css                      */import{u as d,o as l}from"./store-Bd-GaJ7A.js";import{B as v}from"./button-D03WDxHs.js";import{A as c}from"./autosave-status-C-2ROCSd.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CZoC0PK5.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-BtIY51_x.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CizYmaU8.js";import"./createLucideIcon-Dyjsqi2X.js";import"./scale-CeZp9ev8.js";import"./flask-conical-B8YkDI05.js";import"./square-pen-CtQWcd_y.js";import"./index-D5ffGF5e.js";import"./index-c-KpwwTE.js";import"./index-BHnBPLL_.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Cvjo6Gf2.js";import"./useRender-UUjKcALz.js";import"./useRenderElement-DAc_evNv.js";import"./Indicator-DMe9DXMG.js";import"./cn-a2cGjBH1.js";import"./Button-DhaVe3Pc.js";import"./useButton-DE3X1SSh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DWYTXfjy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dr6-wuvG.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-D6HmEtde.js";import"./ReactStore-j6EUT8N4.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-rs4Ho6Q4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BNECF3LD.js";import"./with-selector-B-uzoqSb.js";import"./FloatingRootStore-BZS18lq2.js";import"./useOpenChangeComplete-BakFGN74.js";import"./useAnimationFrame-BWFXTg9O.js";import"./useOnMount-D8dnaa7J.js";import"./useTimeout-DTNTl38g.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-gFK3WbZy.js";import"./store-Da_0VK7u.js";import"./useValueAsRef-CRQZ4rPz.js";import"./useBaseUiId-DWTfcxuz.js";import"./safePolygon-Bn5ZXwCl.js";import"./useFocus-BghVD749.js";import"./usePopupHandleStore-B8Si4Gct.js";import"./FloatingPortalLite-C0ZzjZWB.js";import"./usePositioner-2TKNVUWI.js";import"./DirectionContext-Byd0PSVg.js";import"./ProxyLoader-DJKrUBWC.js";import"./numeric-defaults-CmUSL4q5.js";import"./useTranslation-DyFCJ5W1.js";import"./circle-check-qOTyydvl.js";import"./circle-alert-BniGJk0q.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ut={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const Ht=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,Ht as __namedExportsOrder,Ut as default};
